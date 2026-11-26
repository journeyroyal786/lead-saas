export type BusinessCandidate={name:string;website?:string|null;phone?:string|null;email?:string|null;address?:string|null;city?:string|null;country?:string|null;industry?:string|null;sourceName:string;sourceUrl?:string|null;sourceRecordId?:string|null};
export interface DiscoveryProvider {name:string;discover(input:{query:string;location:string;limit?:number}):Promise<BusinessCandidate[]>;}
export interface EnrichmentProvider {name:string;enrich(input:{domain?:string;businessName:string;country?:string}):Promise<{email?:string|null;phone?:string|null;confidence?:number;sourceUrl?:string|null}>;}
export interface EmailVerificationProvider {name:string;verify(email:string):Promise<{status:"valid"|"invalid"|"unknown"|"catch_all";score?:number;reason?:string}>;}
export interface PhoneValidationProvider {name:string;validate(phone:string,country?:string):Promise<{valid:boolean;type:"mobile"|"landline"|"voip"|"unknown";formatted?:string;reason?:string}>;}
