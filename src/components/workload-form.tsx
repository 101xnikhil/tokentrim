"use client";

import { useState, useSyncExternalStore } from "react";

import { getModelsForProvider, providers, type Provider } from "@/lib/models/pricing.ts";
import { buildOptimizationPlan, type OptimizationPlan } from "@/lib/routing.ts";
import { parseWorkload } from "@/lib/workload-schema.ts";

type Workload = {
  id: string;
  name: string;
  provider: string;
  model: string;
  requestsPerMonth: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  quality: string;
  repeatedPrefix: string;
  batchEligible: string;
};

const storageKey = "tokentrim-workload-draft";

const createWorkload = (id = crypto.randomUUID()): Workload => ({
  id,
  name: "",
  provider: "OpenAI",
  model: "",
  requestsPerMonth: "",
  inputTokens: "",
  outputTokens: "",
  taskType: "chat",
  quality: "good-enough",
  repeatedPrefix: "0",
  batchEligible: "0",
});

const initialWorkloads = [createWorkload("workload-1")];
const initialSnapshot = JSON.stringify(initialWorkloads);
const draftEvent = "tokentrim-draft-updated";

function subscribeToDraft(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(draftEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(draftEvent, callback);
  };
}

function getDraftSnapshot() {
  return window.localStorage.getItem(storageKey) ?? initialSnapshot;
}

const taskTypes = [
  ["chat", "Chat"],
  ["classification", "Classification / extraction"],
  ["summarisation", "Summarisation"],
  ["code", "Code generation"],
  ["rag", "RAG / Q&A"],
  ["agentic", "Agentic / multi-step"],
];

const inputClass =
  "mt-2 w-full rounded-xl border border-[#17211b]/15 bg-white px-3.5 py-3 text-sm text-[#17211b] outline-none transition placeholder:text-[#9aa29d] focus:border-[#347657] focus:ring-2 focus:ring-[#347657]/10";

export function WorkloadForm() {
  const [message, setMessage] = useState("");
  const [estimate, setEstimate] = useState<{
    currentCost: number;
    optimizedCost: number;
    monthlySavings: number;
    annualSavings: number;
    routingSavings: number;
    cachingSavings: number;
    batchSavings: number;
    commitmentSavings: number;
    plans: OptimizationPlan[];
  } | null>(null);
  const savedDraft = useSyncExternalStore(subscribeToDraft, getDraftSnapshot, () => initialSnapshot);
  let workloads = initialWorkloads;
  try {
    const parsed = JSON.parse(savedDraft) as Workload[];
    if (Array.isArray(parsed) && parsed.length > 0) workloads = parsed;
  } catch {
    workloads = initialWorkloads;
  }

  function commitWorkloads(update: (current: Workload[]) => Workload[]) {
    const next = update(workloads);
    window.localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new Event(draftEvent));
  }

  function updateWorkload(id: string, field: keyof Workload, value: string) {
    commitWorkloads((current) =>
      current.map((workload) => (workload.id === id ? { ...workload, [field]: value } : workload)),
    );
    setMessage("");
    setEstimate(null);
  }

  function updateProvider(id: string, provider: Provider) {
    commitWorkloads((current) =>
      current.map((workload) =>
        workload.id === id ? { ...workload, provider, model: "" } : workload,
      ),
    );
    setMessage("");
    setEstimate(null);
  }

  function addWorkload() {
    commitWorkloads((current) => [...current, createWorkload()]);
  }

  function removeWorkload(id: string) {
    commitWorkloads((current) => current.filter((workload) => workload.id !== id));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const plans = workloads.map((workload) =>
        buildOptimizationPlan(
          parseWorkload({
            name: workload.name,
            provider: workload.provider,
            modelId: workload.model,
            requestsPerMonth: workload.requestsPerMonth,
            averageInputTokens: workload.inputTokens,
            averageOutputTokens: workload.outputTokens,
            taskType: workload.taskType,
            quality: workload.quality,
            repeatedPrefixPercent: workload.repeatedPrefix,
            batchEligiblePercent: workload.batchEligible,
          }),
        ),
      );

      const totals = plans.reduce(
        (sum, plan) => ({
          currentCost: sum.currentCost + plan.currentCost,
          optimizedCost: sum.optimizedCost + plan.optimizedCost,
          monthlySavings: sum.monthlySavings + plan.monthlySavings,
          annualSavings: sum.annualSavings + plan.annualSavings,
          routingSavings: sum.routingSavings + plan.routingSavings,
          cachingSavings: sum.cachingSavings + plan.cachingSavings,
          batchSavings: sum.batchSavings + plan.batchSavings,
          commitmentSavings: sum.commitmentSavings + plan.commitmentSavings,
        }),
        {
          currentCost: 0,
          optimizedCost: 0,
          monthlySavings: 0,
          annualSavings: 0,
          routingSavings: 0,
          cachingSavings: 0,
          batchSavings: 0,
          commitmentSavings: 0,
        },
      );

      setEstimate({ ...totals, plans });
      setMessage("Draft saved and calculated using the verified pricing catalogue.");
    } catch (error) {
      setEstimate(null);
      setMessage(error instanceof Error ? error.message : "Could not calculate this workload.");
    }
  }

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

  return (
    <section id="workload-form" className="border-y border-[#17211b]/10 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#347657]">Start with your workload</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">What are you running today?</h2>
          <p className="mt-5 text-base leading-7 text-[#67726b]">
            Add one line for each production workload. Your draft stays in this browser until you are ready to analyze it.
          </p>
        </div>

        <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
          {workloads.map((workload, index) => (
            <fieldset key={workload.id} className="rounded-3xl border border-[#17211b]/10 bg-[#f7f8f4] p-5 sm:p-7">
              <legend className="sr-only">Workload {index + 1}</legend>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7a857e]">Workload {index + 1}</p>
                  <p className="mt-1 text-lg font-semibold">{workload.name || "Untitled workload"}</p>
                </div>
                {workloads.length > 1 && (
                  <button
                    type="button"
                    className="rounded-full border border-[#17211b]/15 bg-white px-3 py-2 text-xs font-semibold text-[#67726b] hover:border-[#a54646] hover:text-[#a54646]"
                    onClick={() => removeWorkload(workload.id)}
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                <label className="text-sm font-semibold">
                  Workload name
                  <input
                    className={inputClass}
                    value={workload.name}
                    onChange={(event) => updateWorkload(workload.id, "name", event.target.value)}
                    placeholder="e.g. Support assistant"
                    required
                  />
                </label>

                <label className="text-sm font-semibold">
                  Provider
                  <select
                    className={inputClass}
                    value={workload.provider}
                    onChange={(event) => updateProvider(workload.id, event.target.value as Provider)}
                  >
                    {providers.map((provider) => (
                      <option key={provider}>{provider}</option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold">
                  Current model
                  <select
                    className={inputClass}
                    value={workload.model}
                    onChange={(event) => updateWorkload(workload.id, "model", event.target.value)}
                    required
                  >
                    <option value="" disabled>Select a current model</option>
                    {getModelsForProvider(workload.provider as Provider).map((model) => (
                      <option key={model.id} value={model.id}>
                        {model.displayName} · {model.tier}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold">
                  Requests per month
                  <input
                    className={inputClass}
                    type="number"
                    min="1"
                    inputMode="numeric"
                    value={workload.requestsPerMonth}
                    onChange={(event) => updateWorkload(workload.id, "requestsPerMonth", event.target.value)}
                    placeholder="40000"
                    required
                  />
                </label>

                <label className="text-sm font-semibold">
                  Average input tokens
                  <input
                    className={inputClass}
                    type="number"
                    min="1"
                    inputMode="numeric"
                    value={workload.inputTokens}
                    onChange={(event) => updateWorkload(workload.id, "inputTokens", event.target.value)}
                    placeholder="2000"
                    required
                  />
                </label>

                <label className="text-sm font-semibold">
                  Average output tokens
                  <input
                    className={inputClass}
                    type="number"
                    min="1"
                    inputMode="numeric"
                    value={workload.outputTokens}
                    onChange={(event) => updateWorkload(workload.id, "outputTokens", event.target.value)}
                    placeholder="500"
                    required
                  />
                </label>

                <label className="text-sm font-semibold">
                  Task type
                  <select
                    className={inputClass}
                    value={workload.taskType}
                    onChange={(event) => updateWorkload(workload.id, "taskType", event.target.value)}
                  >
                    {taskTypes.map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold">
                  Quality requirement
                  <select
                    className={inputClass}
                    value={workload.quality}
                    onChange={(event) => updateWorkload(workload.id, "quality", event.target.value)}
                  >
                    <option value="frontier">Must stay frontier</option>
                    <option value="good-enough">Good enough is fine</option>
                    <option value="cheapest">Cheapest that works</option>
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="text-sm font-semibold">
                    Repeated prefix %
                    <input
                      className={inputClass}
                      type="number"
                      min="0"
                      max="100"
                      value={workload.repeatedPrefix}
                      onChange={(event) => updateWorkload(workload.id, "repeatedPrefix", event.target.value)}
                      required
                    />
                  </label>
                  <label className="text-sm font-semibold">
                    Can wait 24h %
                    <input
                      className={inputClass}
                      type="number"
                      min="0"
                      max="100"
                      value={workload.batchEligible}
                      onChange={(event) => updateWorkload(workload.id, "batchEligible", event.target.value)}
                      required
                    />
                  </label>
                </div>
              </div>
            </fieldset>
          ))}

          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              className="rounded-full border border-[#17211b]/15 bg-white px-5 py-3 text-sm font-semibold hover:border-[#17211b]/35"
              onClick={addWorkload}
            >
              + Add another workload
            </button>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <button type="submit" className="rounded-full bg-[#17211b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2b3c32]">
                Calculate savings
              </button>
              {message && <p className="max-w-md text-sm text-[#347657]" role="status">{message}</p>}
            </div>
          </div>

          {estimate && (
            <section className="rounded-3xl bg-[#17211b] p-6 text-white sm:p-8" aria-labelledby="estimate-title">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#91d7b4]">Deterministic estimate</p>
              <h3 id="estimate-title" className="mt-2 text-2xl font-semibold">Your first TokenTrim result</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-sm text-white/60">Current monthly cost</p>
                  <p className="mt-1 text-2xl font-semibold">{formatCurrency(estimate.currentCost)}</p>
                </div>
                <div>
                  <p className="text-sm text-white/60">Optimized monthly cost</p>
                  <p className="mt-1 text-2xl font-semibold">{formatCurrency(estimate.optimizedCost)}</p>
                </div>
                <div>
                  <p className="text-sm text-white/60">Monthly savings</p>
                  <p className="mt-1 text-2xl font-semibold text-[#91d7b4]">{formatCurrency(estimate.monthlySavings)}</p>
                </div>
                <div>
                  <p className="text-sm text-white/60">Annual savings</p>
                  <p className="mt-1 text-2xl font-semibold text-[#91d7b4]">{formatCurrency(estimate.annualSavings)}</p>
                </div>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <h4 className="text-sm font-semibold text-white/80">Where the monthly savings come from</h4>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["Model routing", estimate.routingSavings],
                    ["Prompt caching", estimate.cachingSavings],
                    ["Batch processing", estimate.batchSavings],
                    ["Commitment", estimate.commitmentSavings],
                  ].map(([label, value]) => (
                    <div key={label as string} className="rounded-2xl bg-white/7 p-4">
                      <p className="text-xs text-white/55">{label}</p>
                      <p className="mt-1 text-lg font-semibold">{formatCurrency(value as number)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-white/15 pt-6">
                <h4 className="text-sm font-semibold text-white/80">Recommendation details</h4>
                {estimate.plans.map((plan) => (
                  <article key={`${plan.workloadName}-${plan.currentModelId}`} className="rounded-2xl bg-white/7 p-4 sm:p-5">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <p className="font-semibold">{plan.workloadName}</p>
                      <p className="text-sm text-[#91d7b4]">
                        {plan.currentModelName} → {plan.recommendedModelName}
                      </p>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-white/55">{plan.reason}</p>
                  </article>
                ))}
              </div>

              <p className="mt-6 text-xs leading-5 text-white/55">
                Routing is a conservative same-provider policy, not a quality guarantee. Test the suggested model on a representative evaluation set before changing production traffic.
              </p>
            </section>
          )}
        </form>
      </div>
    </section>
  );
}
