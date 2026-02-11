"use client";

import { useState } from "react";
import { fetchBusiness } from "@/lib/api";
import type { Business } from "@/types";
import { TierCard } from "../components/TierCard";

export default function ObligationPage() {
  const [businessId, setBusinessId] = useState("");
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusiness(null);
    if (!businessId) return;
    setLoading(true);
    try {
      const b = await fetchBusiness(Number(businessId));
      setBusiness(b);
    } catch (err) {
      console.error(err);
      setError("Business not found for this session.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          Waste obligation viewer
        </h2>
        <p className="text-sm text-slate-300">
          Quickly look up the mandatory disposal option and AI-assigned tier for
          any business registered in this runtime session.
        </p>
      </div>
      <form
        onSubmit={handleLookup}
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
          {loading ? "Loading..." : "View obligation"}
        </button>
        <p className="text-xs text-slate-400">
          IDs start at 1 and increment per registration in this in-memory
          backend.
        </p>
      </form>
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <TierCard business={business} />
    </div>
  );
}

