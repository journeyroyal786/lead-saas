export type BusinessSignals={business_name?:string;industry?:string|null;website?:string|null;phone?:string|null;email?:string|null;city?:string|null;country?:string|null};
export function scoreBusiness(d:BusinessSignals):number{
 let score=0;
 if(d.business_name?.trim()) score+=10;
 if(d.website) score+=20;
 if(d.phone) score+=15;
 if(d.email) score+=20;
 if(d.industry) score+=10;
 if(d.city&&d.country) score+=10;
 if(d.website&&d.email&&d.phone) score+=15;
 return Math.min(100,score);
}
