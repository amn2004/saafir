"use client";

import { useState } from "react";
import { fetchCompliance } from "@/lib/api";
import type { ComplianceSummary } from "@/types";
import { ComplianceCard } from "../components/ComplianceCard";
import { WasteChart } from "../components/WasteChart";

export default function DashboardPage() {
  const [businessId, setBusinessId] = useState("");
  const [data, setData] = useState<ComplianceSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRunAudit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setData(null);
    if (!businessId) return;
    setLoading(true);
    try {
      const summary = await fetchCompliance(Number(businessId));
      setData(summary);
    } catch (err) {
      console.error(err);
      setError("Unable to calculate compliance for this business.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          Compliance dashboard
        </h2>
        <p className="text-sm text-slate-300">
          Run a lightweight AI compliance audit for a registered business.
          Behind the scenes, the backend compares AI-predicted waste with
          reported tonnage from receipts and applies simple anomaly rules.
        </p>
      </div>
      <form
        onSubmit={handleRunAudit}
        className="flex flex-wrap items-end gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4"
      >
        <div>
          <label className="block text-sm font-medium text-slate-200">
            Business ID
          </label>
          <input
            type="number"
            min={1}
            className="mt-1 w-40 rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
            value={businessId}
            onChange={(e) => setBusinessId(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
        >
          {loading ? "Running audit..." : "Run compliance audit"}
        </button>
        <p className="text-xs text-slate-400">
          Make sure you have a prediction (from registration) and some receipts
          for this business ID.
        </p>
      </form>
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <div className="grid gap-6 md:grid-cols-[1.5fr,1.5fr]">
        <ComplianceCard data={data} />
        <WasteChart
          predictedMin={data?.prediction.predicted_min_tons ?? null}
          reportedTotal={data?.reported_total_tons ?? null}
        />
      </div>
    </div>
  );
}

