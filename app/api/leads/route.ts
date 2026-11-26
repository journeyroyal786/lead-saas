import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase";
import { scoreBusiness } from "@/lib/scoring";
const LeadSchema=z.object({
 business_name:z.string().min(1).max(250),
 industry:z.string().max(120).optional().nullable(),
 website:z.string().url().optional().nullable(),
 phone:z.string().max(60).optional().nullable(),
 email:z.string().email().optional().nullable(),
 city:z.string().max(120).optional().nullable(),
 country:z.string().max(120).optional().nullable(),
 source_name:z.string().max(120).optional().nullable(),
 source_url:z.string().url().optional().nullable()
});
export async function POST(req:Request){
 const secret=process.env.API_INGEST_KEY;
 if(secret && req.headers.get("x-api-key")!==secret) return NextResponse.json({error:"Unauthorized"},{status:401});
 const body=await req.json().catch(()=>null);
 const items=Array.isArray(body?.leads)?body.leads:(body?.lead?[body.lead]:[]);
 if(!items.length) return NextResponse.json({error:"Provide lead or leads array"},{status:400});
 const parsed=items.map((x:any)=>LeadSchema.safeParse(x));
 const invalid=parsed.filter(x=>!x.success);
 if(invalid.length) return NextResponse.json({error:"Validation failed",invalidCount:invalid.length,details:invalid.map(x=>x.success?null:x.error.flatten())},{status:400});
 const supabase=createAdminClient();
 if(!supabase) return NextResponse.json({error:"Supabase service configuration missing"},{status:503});
 const records=parsed.map(x=>{const d=(x as any).data;return {name:d.business_name,industry:d.industry??null,website:d.website??null,phone:d.phone??null,email:d.email??null,city:d.city??null,country:d.country??null,lead_score:scoreBusiness(d),source_name:d.source_name??"API import",source_url:d.source_url??null};});
 const {data,error}=await supabase.from("businesses").insert(records).select("id,name");
 if(error) return NextResponse.json({error:error.message},{status:500});
 return NextResponse.json({inserted:data?.length??0,records:data},{status:201});
}
