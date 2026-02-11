export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-800 bg-slate-900/70 p-6">
        <h2 className="text-lg font-semibold text-slate-100">
          Municipal overview – hackathon prototype
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Saafir demonstrates how a municipality could combine mandatory waste
          service contracts (prevention layer) with an AI auditor (verification
          layer). Data lives only in memory so you can rapidly prototype flows
          without any database setup.
        </p>
        <ul className="mt-4 grid gap-4 text-sm text-slate-200 md:grid-cols-3">
          <li className="rounded-md bg-slate-950/70 p-4">
            <p className="font-semibold text-emerald-300">
              1. Register a business
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Provide activity description and size. Gemini (or fallback logic)
              classifies the waste tier and expected monthly waste range.
            </p>
          </li>
          <li className="rounded-md bg-slate-950/70 p-4">
            <p className="font-semibold text-emerald-300">
              2. Capture disposal receipts
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Log basic metadata (type, tons, facility, date) to simulate
              mandatory documentation without file storage.
            </p>
          </li>
          <li className="rounded-md bg-slate-950/70 p-4">
            <p className="font-semibold text-emerald-300">
              3. Run AI compliance audit
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Compare predicted vs reported waste. Simple rule-based anomaly
              detection assigns a risk level and compliance score.
            </p>
          </li>
        </ul>
      </section>
      <section className="grid gap-4 text-sm text-slate-300 md:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-5">
          <h3 className="text-sm font-semibold text-slate-100">
            Prevention layer – service contracts
          </h3>
          <p className="mt-2 text-xs text-slate-400">
            Each registered business is assigned a waste service tier (Tier
            1–3). Tiers represent the obligation level for contracted service
            providers vs self-transport options, mirroring real municipal
            ordinances.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-5">
          <h3 className="text-sm font-semibold text-slate-100">
            Verification layer – AI auditor
          </h3>
          <p className="mt-2 text-xs text-slate-400">
            A lightweight AI model estimates expected waste for each business.
            Simple thresholds highlight under-reporting risk, giving staff a
            quick triage tool rather than a black-box score.
          </p>
        </div>
      </section>
    </div>
  );
}

