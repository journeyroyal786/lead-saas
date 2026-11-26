import { createClient as supabaseCreate } from "@supabase/supabase-js";
export function createClient(){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key) return null;
 return supabaseCreate(url,key);
}
export function createAdminClient(){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key) return null;
 return supabaseCreate(url,key,{auth:{persistSession:false}});
}
