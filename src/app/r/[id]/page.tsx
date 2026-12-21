import {notFound} from "next/navigation";
import Link from "next/link";
import {Report} from "@/components/report";
import {readReport,summary,usd} from "@/lib/report";
type Props={params:Promise<{id:string}>};
function read(id:string){try{return readReport(id);}catch{notFound();}}
export async function generateMetadata({params}:Props){
 const {id}=await params;
 const title=usd(summary(read(id)).saved)+" potential monthly savings | TokenTrim";
 const base=process.env.SITE_URL||(process.env.VERCEL_URL?"https://"+process.env.VERCEL_URL:"http://localhost:3000");
 return {metadataBase:new URL(base),title,robots:{index:false},openGraph:{title},twitter:{card:"summary_large_image" as const,title}};
}
export default async function Page({params}:Props){
 const rows=read((await params).id);
 return <main className="mx-auto w-full max-w-6xl space-y-6 p-5"><h1 className="text-3xl font-semibold">TokenTrim · Shared estimate</h1><Report rows={rows}/><Link className="underline" href="/">Run your own audit →</Link></main>;
}
