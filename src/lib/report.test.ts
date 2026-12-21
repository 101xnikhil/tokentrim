import test from "node:test";
import assert from "node:assert/strict";
import {extract} from "./intake.ts";
import {readReport,shareId,summary} from "./report.ts";
import {parseWorkload} from "./workload-schema.ts";
const line={name:"Private Company",modelId:"gpt-6.3-astra",provider:"OpenAI",taskType:"chat",quality:"good-enough",requestsPerMonth:40000,averageInputTokens:2000,averageOutputTokens:500,repeatedPrefixPercent:60,batchEligiblePercent:20,inferred:["quality"]};
const row=parseWorkload(line);
test("AI accepts a complete line and marks guesses",()=>assert.deepEqual(extract(JSON.stringify({lines:[line]}))[0].inferred,["quality"]));
test("AI rejects guessed costs, invalid numbers and missing provenance",()=>{
 for(const patch of [{cost:1},{averageInputTokens:true},{inferred:undefined},{batchEligiblePercent:null},{provider:"DeepSeek"}]) assert.throws(()=>extract(JSON.stringify({lines:[{...line,...patch}]})));
});
test("share roundtrip omits names, preserves totals and rejects malformed links",()=>{
 const id=shareId([row]);
 assert.ok(!atob(id.slice(37)).includes("Private"));
 assert.equal(summary(readReport(id)).saved,summary([row]).saved);
 assert.throws(()=>readReport("bad"));
});
test("switch and split are exclusive and savings reconcile",()=>{
 for(const quality of ["frontier","good-enough","cheapest"]){
 const {lines,saved}=summary([parseWorkload({...line,quality})]);
 const s=lines[0].savings;
 assert.equal(s[0]*s[1],0);
 assert.ok(Math.abs(s.reduce((a,b)=>a+b,0)-saved)<1e-6);
 if(quality==="frontier") assert.equal(s[0]+s[1],0);
 }
});
test("missing mid tier allows a partial route without a full switch",()=>{
 const {lines}=summary([{...row,provider:"DeepSeek",modelId:"deepseek-v4-pro"}]);
 assert.ok(lines[0].savings[1]>0);
});
