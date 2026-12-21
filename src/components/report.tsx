import {summary,usd} from "@/lib/report";
import type {ValidatedWorkload} from "@/lib/workload-schema";

export function Report({rows}:{rows:ValidatedWorkload[]}){
 const {lines,before,after,saved}=summary(rows);
 return <section className="space-y-6 rounded-3xl bg-[#17211b] p-6 text-white sm:p-9">
  <h2 className="text-sm font-semibold tracking-widest text-[#91d7b4]">MONTHLY COST REVIEW</h2>
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
   {Object.entries({"Current bill":before,"Optimized bill":after,"Monthly savings":saved,"Annual savings":saved*12}).map(([label,v])=><div key={label}><p className="text-sm text-white/75">{label}</p><strong className="text-2xl break-all">{usd(v)}</strong></div>)}
  </div>
  <h3 className="border-t border-white/20 pt-5 font-semibold">Where the savings come from</h3>
  {["Model switch","Split routing","Prompt caching","Batch processing","Meterline commitment"].map((label,i)=>{
    const value=lines.reduce((a,l)=>a+l.savings[i],0);
    return <div key={label} className="grid grid-cols-[8rem_1fr_auto] items-center gap-3 text-sm"><span>{label}</span><div className="h-2 rounded bg-white/10"><div className="h-full rounded bg-[#91d7b4]" style={{width:(saved?value/saved*100:0)+"%"}}/></div>{usd(value)}</div>;
  })}
  <p className="text-sm text-white/80">Choose a switch or split first. Assume repeated input hits cache, then discount eligible batches and apply Meterline’s hypothetical 20% to the remainder. Cache writes and storage can reduce savings.</p>
  {lines.map((l,i)=><article key={i} className="rounded-2xl bg-white p-5 text-[#17211b]">
    <h3 className="text-xl font-bold break-words">{l.w.name} · {usd(l.before-l.optimized)} saved/month</h3>
    <p className="mt-2 text-sm">{l.w.requestsPerMonth.toLocaleString("en-US")} requests/month · {l.w.averageInputTokens} in / {l.w.averageOutputTokens} out per request</p>
    <p className="my-3 font-semibold">{l.current.displayName} ({usd(l.before)}) → {l.target} ({usd(l.optimized)})</p>
    <p className="text-sm">{l.reason}</p>
    <p className="my-3 text-sm">A 30% easy-request pilot would save {usd(l.splitSavings)} extra versus keeping the current model with discounts. The modest split limits quality risk. Disabled for frontier, code, agents or no cheaper small model.</p>
    <h4 className="mt-5 font-semibold">Three options at list price · verify quality before switching</h4>
    {l.options.map(m=><div key={m.id} className="grid gap-1 border-t border-black/10 py-3 text-sm sm:grid-cols-[2fr_1fr_2fr_auto]"><a className="underline" href={m.pricingUrl}>{m.displayName}</a><span>{m.tier}</span><span>{m.tier==="small"?"Check complex cases":m.tier==="mid-tier"?"Test edge cases":"Higher capacity for complex tasks"}</span><strong>{usd(m.cost.currentCost)}</strong></div>)}
  </article>)}
  <p className="text-lg font-semibold">{saved>1000?"Discuss committed capacity with Meterline":saved<50?"Limited savings here. Consider waiting for a price drop.":"Validate the recommendation on real examples first."}</p>
 </section>;
}
