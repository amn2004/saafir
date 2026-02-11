"use client";

import { useState } from "react";
import { submitReceipt } from "@/lib/api";
import type { Receipt } from "@/types";

type Props = {
  businessId: number | null;
  onSubmitted(receipt: Receipt): void;
};

export function ReceiptForm({ businessId, onSubmitted }: Props) {
  const [form, setForm] = useState({
    waste_type: "",
    quantity_tons: "",
    facility_id: "",
    disposal_date: new Date().toISOString().slice(0, 10),
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!businessId) {
      setError("Enter a business ID first.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const quantity = parseFloat(form.quantity_tons);
      const receipt = await submitReceipt({
        business_id: businessId,
        waste_type: form.waste_type,
        quantity_tons: quantity,
        facility_id: form.facility_id,
        disposal_date: form.disposal_date,
      });
      onSubmitted(receipt);
      setForm({
        ...form,
        waste_type: "",
        quantity_tons: "",
      });
    } catch (err) {
      console.error(err);
      setError("Failed to submit receipt.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-5"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-200">
            Waste type
          </label>
          <input
            type="text"
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
            placeholder="Mixed municipal, organics..."
            value={form.waste_type}
            onChange={(e) => setForm({ ...form, waste_type: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200">
            Quantity (tons)
          </label>
          <input
            type="number"
            step="0.01"
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
            value={form.quantity_tons}
            onChange={(e) =>
              setForm({ ...form, quantity_tons: e.target.value })
            }
            required
          />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-200">
            Facility ID
          </label>
          <input
            type="text"
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
            value={form.facility_id}
            onChange={(e) =>
              setForm({ ...form, facility_id: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200">
            Disposal date
          </label>
          <input
            type="date"
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
            value={form.disposal_date}
            onChange={(e) =>
              setForm({ ...form, disposal_date: e.target.value })
            }
            required
          />
        </div>
      </div>
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit receipt metadata"}
      </button>
      <p className="mt-1 text-xs text-slate-400">
        Prototype only stores metadata (no file upload). Each submission is
        treated independently during runtime.
      </p>
    </form>
  );
}

