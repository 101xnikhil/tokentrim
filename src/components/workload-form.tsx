"use client";

import { useState, useSyncExternalStore } from "react";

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

const providers = ["OpenAI", "Anthropic", "Google Gemini", "Mistral", "DeepSeek", "Together AI"];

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
  }

  function addWorkload() {
    commitWorkloads((current) => [...current, createWorkload()]);
  }

  function removeWorkload(id: string) {
    commitWorkloads((current) => current.filter((workload) => workload.id !== id));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Your workload draft is saved. The deterministic cost engine is the next build step.");
  }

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
                    onChange={(event) => updateWorkload(workload.id, "provider", event.target.value)}
                  >
                    {providers.map((provider) => (
                      <option key={provider}>{provider}</option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold">
                  Current model
                  <input
                    className={inputClass}
                    value={workload.model}
                    onChange={(event) => updateWorkload(workload.id, "model", event.target.value)}
                    placeholder="Enter the exact API model"
                    required
                  />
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
                Save workload draft
              </button>
              {message && <p className="max-w-md text-sm text-[#347657]" role="status">{message}</p>}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
