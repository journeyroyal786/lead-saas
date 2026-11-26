export function normalizeEmail(email?:string|null){return email?.trim().toLowerCase()||null;}
export function normalizeWebsite(input?:string|null){
 if(!input?.trim()) return null;
 try { const url=new URL(input.startsWith("http")?input:`https://${input}`); return url.origin.toLowerCase(); } catch { return null; }
}
export function normalizePhone(input?:string|null,countryCode="+971"){
 if(!input) return null;
 const digits=input.replace(/[^\d+]/g,"");
 if(digits.startsWith("+")) return digits;
 if(digits.startsWith("00")) return `+${digits.slice(2)}`;
 return `${countryCode}${digits.replace(/^0/,"")}`;
}
