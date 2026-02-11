import type { Business } from "@/types";

type Props = {
  business: Business | null;
};

export function TierCard({ business }: Props) {
  if (!business) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/40 p-5 text-sm text-slate-300">
        Once a business is registered, its AI-assigned tier and disposal
        obligations will appear here.
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-lg border border-emerald-700/60 bg-slate-900/70 p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-100">
          AI Waste Service Tier
        </h3>
        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
          {business.tier}
        </span>
      </div>
      <p className="text-sm text-slate-200">
        Required disposal:{" "}
        <span className="font-medium text-emerald-300">
          {business.disposal_option}
        </span>
      </p>
      <p className="text-xs text-slate-400">
        {business.tier_rationale ??
          "Tier assigned by rule-based fallback – configure Gemini to enable richer reasoning."}
      </p>
      {business.predicted_min_tons != null &&
        business.predicted_max_tons != null && (
          <p className="text-xs text-slate-300">
            Expected monthly waste range:{" "}
            <span className="font-semibold text-emerald-300">
              {business.predicted_min_tons} – {business.predicted_max_tons} tons
            </span>
          </p>
        )}
    </div>
  );
}

