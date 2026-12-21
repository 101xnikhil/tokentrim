import { createHmac } from "node:crypto";
import { extract, prompt } from "@/lib/intake";
import { readReport,shareId } from "@/lib/report";

const reply=(message:string,status=400)=>Response.json({message},{status});
async function post(url:string,key:string,body:unknown,db=false){
 return fetch(url,{method:"POST",signal:AbortSignal.timeout(9000),headers:{
 "Content-Type":"application/json",Authorization:"Bearer "+key,...(db?{apikey:key}:{})},body:JSON.stringify(body)});
}
export async function POST(req:Request,{params}:{params:Promise<{kind:string}>}){
 const {kind}=await params;
 if(!["lead","intake"].includes(kind)) return reply("Unknown route",404);
 if(!req.headers.get("content-type")?.startsWith("application/json")) return reply("JSON required",415);
 const reader=req.body?.getReader();
 if(!reader) return reply("Missing body");
 let raw="";
 const decoder=new TextDecoder();
 let bytes=0;
 for(;;){
  const {done,value}=await reader.read();
  if(done) break;
  bytes+=value.length;
  if(bytes>8192){await reader.cancel();return reply("Request too large",413);}
  raw+=decoder.decode(value,{stream:true});
 }
 let data:Record<string,unknown>;
 try{data=JSON.parse(raw+decoder.decode());}catch{return reply("Malformed JSON");}
 const {SUPABASE_URL:url,SUPABASE_SERVICE_ROLE_KEY:key,OPENAI_API_KEY:ai,RESEND_API_KEY:mail,EMAIL_FROM:from,SITE_URL:site}=process.env;
 const isAI=kind==="intake";
 const fallback="AI intake unavailable. Enter your workload manually below.";
 if(!data || typeof data!=="object") return reply("Invalid input");
 if(isAI&&(typeof data.text!=="string"||!data.text.trim()||data.text.length>1200)) return reply("Describe your workload in 1–1,200 characters.");
 let report="";
 if(!isAI){
  if(typeof data.email!=="string"||!/^\S+@[^\s@,]+\.[^\s@,]+$/.test(data.email)||data.email.length>254||/[,;<>]/.test(data.email)) return reply("Enter one valid email.");
  for(const field of ["company","role","spend","intent"]) if(typeof data[field]!=="string"||String(data[field]).length>100) return reply("Check optional fields.");
  try{ report=shareId(readReport(String(data.report))); }catch{return reply("Invalid report");}
 }
 if(!url||!key||(isAI&&!ai)) return reply(isAI?fallback:"Saving is offline. Copy the report link instead.",503);
 const ip=process.env.VERCEL?req.headers.get("x-vercel-forwarded-for")?.split(",")[0]:"local";
 const client_id=createHmac("sha256",key).update(ip||"unknown").digest("hex");
 let saved=false;
 try{
  const reserve=await post(url+"/rest/v1/rpc/tt_reserve",key,{client_id,kind},true);
  if(!reserve.ok||await reserve.json()!==true) return reply(isAI?fallback:"Limit reached or storage offline. Copy your link.",429);
  if(isAI){
   const response=await post("https://api.openai.com/v1/responses",ai!,{
    model:"gpt-6-luna",instructions:prompt,input:data.text,store:false,max_output_tokens:1800,text:{format:{type:"json_object"}}});
   if(!response.ok) throw Error();
   const result=await response.json();
   if(result.status!=="completed") throw Error();
   const message=result.output.find((item:{type:string})=>item.type==="message");
   const lines=extract(message.content[0].text);
   return Response.json({lines});
  }
  const {email,company,role,spend,intent}=data;
  const stored=await post(url+"/rest/v1/tt_leads",key,{email,company,role,spend,intent,report},true);
  if(!stored.ok) throw Error();
  saved=true;
  if(!mail||!from||!site) throw Error();
  const result=await post("https://api.resend.com/emails",mail,{from,to:[email],subject:"Your TokenTrim report",text:"Open your savings report at "+new URL("/r/"+report,site).href});
  if(!result.ok) throw Error();
  return reply("Report saved. Please check your inbox.",200);
 }catch{return reply(isAI?fallback:saved?"Saved, but email failed. Copy the link below.":"Saving unavailable. Copy your report link.",503);}
}
