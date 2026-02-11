import type { ComplianceSummary } from "@/types";

type Props = {
  data: ComplianceSummary | null;
};

const riskColors: Record<string, string> = {
  low: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  medium: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  high: "bg-rose-500/15 text-rose-300 border-rose-500/40",
};

export function ComplianceCard({ data }: Props) {
  if (!data) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/40 p-5 text-sm text-slate-300">
        Compliance risk and score will appear here once you query a registered
        business.
      </div>
    );
  }

  const badgeColor = riskColors[data.risk_level] ?? riskColors.low;

  return (
    <div className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/70 p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">
            Compliance AI Auditor
          </h3>
          <p className="text-xs text-slate-400">
            {data.business.name} – Tier {data.business.tier}
          </p>
        </div>
        <div className={`rounded-full border px-3 py-1 text-xs font-semibold ${badgeColor}`}>
          Risk: {data.risk_level.toUpperCase()}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <p className="text-xs text-slate-400">Predicted monthly range</p>
          <p className="text-sm font-semibold text-emerald-300">
            {data.prediction.predicted_min_tons} –{" "}
            {data.prediction.predicted_max_tons} t
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Reported total</p>
          <p className="text-sm font-semibold text-slate-100">
            {data.reported_total_tons} t
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Compliance score</p>
          <p className="text-2xl font-bold text-slate-50">
            {data.compliance_score}
            <span className="text-sm font-normal text-slate-400">/100</span>
          </p>
        </div>
      </div>
      <p className="text-sm text-slate-200">{data.recommendation}</p>
    </div>
  );
}

