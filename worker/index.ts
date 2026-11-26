import { Queue, Worker } from "bullmq";
import IORedis from "ioredis";
const connection=new IORedis(process.env.REDIS_URL??"redis://localhost:6379",{maxRetriesPerRequest:null});
export const enrichmentQueue=new Queue("lie-enrichment",{connection});
const worker=new Worker("lie-enrichment",async job=>{
 const {businessId,task}=job.data as {businessId?:string;task:string};
 console.log("Worker job",job.id,task,businessId);
 // Replace this safe placeholder with an authorized provider adapter.
 // Always persist provenance, provider, timestamps, and confidence.
 return {status:"placeholder-complete",businessId,task};
},{connection,concurrency:3});
worker.on("completed",job=>console.log(`Completed ${job.id}`));
worker.on("failed",(job,err)=>console.error(`Failed ${job?.id}`,err.message));
console.log("LIE worker started.");
process.on("SIGTERM",async()=>{await worker.close();await connection.quit();process.exit(0);});
