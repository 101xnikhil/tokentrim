import {ImageResponse} from "next/og";
import {readReport,summary,usd} from "@/lib/report";
export const size={width:1200,height:630};
export const contentType="image/png";
export default async function Image({params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 let amount;
 try{amount=usd(summary(readReport(id)).saved);}catch{return new Response(null,{status:404});}
 return new ImageResponse(<div style={{background:"#17211b",color:"white",display:"flex",flexDirection:"column",padding:80,width:"100%",height:"100%",fontSize:48}}>TokenTrim · LLM cost review<div style={{color:"#91d7b4",fontSize:amount.length>15?54:100,marginTop:100}}>{amount}</div>Potential savings per month</div>,size);
}
