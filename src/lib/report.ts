import { parseWorkload, type ValidatedWorkload } from "./workload-schema.ts";
import { buildOptimizationPlan } from "./routing.ts";
import { modelCatalog } from "./models/pricing.ts";
import { calculateWorkloadCost } from "./cost-engine.ts";

export function shareId(rows: ValidatedWorkload[]) {
  const data = rows.map(w => [w.modelId,w.requestsPerMonth,w.averageInputTokens,w.averageOutputTokens,w.taskType,w.quality,w.repeatedPrefixPercent,w.batchEligiblePercent]);
  return crypto.randomUUID()+"."+btoa(JSON.stringify(data)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
}

export function readReport(id:string) {
  if(id.length>3000 || !/^[a-f0-9-]{36}\.[\w-]+$/.test(id)) throw Error("Invalid report");
  const data = JSON.parse(atob(id.slice(37).replaceAll("-","+").replaceAll("_","/")));
  if(!Array.isArray(data)||!data.length||data.length>12) throw Error("Invalid size");
  return data.map((row,i)=>{
    if(!Array.isArray(row)||row.length!==8) throw Error("Invalid line");
    const [modelId,requestsPerMonth,averageInputTokens,averageOutputTokens,taskType,quality,repeatedPrefixPercent,batchEligiblePercent]=row;
    return parseWorkload({name:"Workload "+(i+1),provider:modelCatalog.find(m=>m.id===modelId)?.provider,modelId,requestsPerMonth,averageInputTokens,averageOutputTokens,taskType,quality,repeatedPrefixPercent,batchEligiblePercent});
  });
}

export function analyze(w:ValidatedWorkload){
  const plan=buildOptimizationPlan(w);
  const candidates=modelCatalog.map(model=>({...model,cost:calculateWorkloadCost({...w,modelId:model.id})}))
    .sort((a,b)=>a.cost.optimizedCost-b.cost.optimizedCost);
  const current=candidates.find(m=>m.id===w.modelId)!;
  const selected=candidates.find(m=>m.id===plan.recommendedModelId)!;
  const small=candidates.find(m=>m.provider===w.provider && m.tier==="small")!;
  const share=w.quality==="frontier" || ["agentic","code"].includes(w.taskType) || small.cost.optimizedCost>=current.cost.optimizedCost || small.cost.currentCost>=current.cost.currentCost ? 0 : 0.3;
  const mixed=(key:keyof typeof current.cost)=>current.cost[key]*(1-share)+small.cost[key]*share;
  const split=share>0 && mixed("optimizedCost")<Math.min(selected.cost.optimizedCost,current.cost.optimizedCost);
  const best=selected.cost.optimizedCost<current.cost.optimizedCost?selected:current;
  const cost=(key:keyof typeof current.cost)=>split?mixed(key):best.cost[key];
  const change=current.cost.currentCost-cost("currentCost");
  return {w,current,options:[current,...candidates.filter(m=>m.provider===w.provider&&m.id!==current.id),...candidates.filter(m=>m.provider!==w.provider)].slice(0,3).sort((a,b)=>a.cost.currentCost-b.cost.currentCost),
    target:split?"30% "+small.displayName+" + 70% "+current.displayName:best.displayName,
    reason:split?"Pilot a 30% easy queue for repetitive requests. Keep complex work on the current model.":best.id===selected.id?plan.reason:"Keeping this model costs less after discounts.",
    splitSavings:current.cost.optimizedCost-mixed("optimizedCost"),
    savings:[split?0:change,split?change:0,cost("cachingSavings"),cost("batchSavings"),cost("commitmentSavings")],
    optimized:cost("optimizedCost"),before:current.cost.currentCost};
}
export function summary(rows:ValidatedWorkload[]){
  const lines=rows.map(analyze);
  const before=lines.reduce((a,l)=>a+l.before,0);
  const after=lines.reduce((a,l)=>a+l.optimized,0);
  return {lines,before,after,saved:before-after};
}
export const usd=(n:number)=>n.toLocaleString("en-US",{style:"currency",currency:"USD"});
