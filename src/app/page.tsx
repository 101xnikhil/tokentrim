import { WorkloadForm } from "@/components/workload-form";

const providers = ["OpenAI", "Anthropic", "Gemini", "Mistral", "DeepSeek", "Open models"];

const steps = [
  {
    number: "01",
    title: "Describe your workload",
    description: "Add request volume, token usage, task type, and the quality level you need.",
  },
  {
    number: "02",
    title: "Compare real options",
    description: "We compare current provider prices, caching, batch processing, and model routing.",
  },
  {
    number: "03",
    title: "Keep the savings",
    description: "Get a clear report showing what to change, why it works, and the expected impact.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8f4] text-[#17211b]">
      <header className="border-b border-[#17211b]/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <a className="flex items-center gap-3" href="#top" aria-label="TokenTrim home">
            <span className="grid size-9 place-items-center rounded-xl bg-[#17211b] text-sm font-bold text-white">
              T
            </span>
            <span className="text-lg font-semibold tracking-[-0.03em]">TokenTrim</span>
          </a>
          <a
            className="rounded-full border border-[#17211b]/15 bg-white px-4 py-2 text-sm font-semibold transition hover:border-[#17211b]/35"
            href="#workload-form"
          >
            Start free audit
          </a>
        </div>
      </header>

      <section id="top" className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:py-28">
        <div className="flex flex-col justify-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#347657]">
            LLM cost optimizer
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Cut your LLM bill, not your product quality.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#526058]">
            See where model choice, prompt caching, batch processing, and smarter routing can reduce your AI infrastructure spend.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              className="rounded-full bg-[#17211b] px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#2b3c32]"
              href="#workload-form"
            >
              Analyze my workload
            </a>
            <a
              className="rounded-full px-6 py-3.5 text-center text-sm font-semibold text-[#526058] transition hover:bg-white"
              href="#how-it-works"
            >
              See how it works
            </a>
          </div>
          <p className="mt-5 text-sm text-[#6f7a73]">No login required. Review the result before sharing your email.</p>
        </div>

        <div id="audit" className="rounded-[2rem] border border-[#17211b]/10 bg-white p-5 shadow-[0_24px_80px_rgba(23,33,27,0.10)] sm:p-7">
          <div className="flex items-start justify-between border-b border-[#17211b]/10 pb-5">
            <div>
              <p className="text-sm font-semibold">Workload preview</p>
              <p className="mt-1 text-sm text-[#758078]">Support assistant</p>
            </div>
            <span className="rounded-full bg-[#e9f5ed] px-3 py-1 text-xs font-semibold text-[#347657]">Example</span>
          </div>

          <div className="grid grid-cols-2 gap-3 py-5">
            <div className="rounded-2xl bg-[#f7f8f4] p-4">
              <p className="text-xs text-[#758078]">Requests / month</p>
              <p className="mt-2 text-xl font-semibold tracking-[-0.03em]">40,000</p>
            </div>
            <div className="rounded-2xl bg-[#f7f8f4] p-4">
              <p className="text-xs text-[#758078]">Current model</p>
              <p className="mt-2 text-xl font-semibold tracking-[-0.03em]">Frontier</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#17211b] p-5 text-white">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs text-white/60">Potential monthly savings</p>
                <p className="mt-2 text-4xl font-semibold tracking-[-0.05em]">$1,284</p>
              </div>
              <p className="text-sm font-semibold text-[#8ed5ad]">−48%</p>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[48%] rounded-full bg-[#8ed5ad]" />
            </div>
          </div>

          <p className="mt-5 text-xs leading-5 text-[#758078]">
            Example only. Your report uses current model pricing and the workload details you provide.
          </p>
        </div>
      </section>

      <section className="border-y border-[#17211b]/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-9 gap-y-4 px-5 py-6 sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8a938d]">Compare across</span>
          {providers.map((provider) => (
            <span key={provider} className="text-sm font-semibold text-[#526058]">
              {provider}
            </span>
          ))}
        </div>
      </section>

      <WorkloadForm />

      <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#347657]">How it works</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">A cost review your team can understand.</h2>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="rounded-3xl border border-[#17211b]/10 bg-white p-6">
              <p className="font-mono text-xs text-[#347657]">{step.number}</p>
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#67726b]">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#17211b]/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-sm text-[#758078] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>TokenTrim — independent LLM cost analysis.</p>
          <p>Prices and recommendations are always shown with their sources.</p>
        </div>
      </footer>
    </main>
  );
}
