"use client";

import { useState } from "react";
import type { Receipt } from "@/types";
import { ReceiptForm } from "../components/ReceiptForm";

export default function UploadPage() {
  const [businessId, setBusinessId] = useState("");
  const [receipts, setReceipts] = useState<Receipt[]>([]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          Upload disposal receipts (metadata only)
        </h2>
        <p className="text-sm text-slate-300">
          Link receipts to a business ID and store only structured metadata.
          This keeps the prototype light while still showing how a mandatory
          documentation flow might look.
        </p>
      </div>
      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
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
        <p className="mt-1 text-xs text-slate-400">
          Use an ID from the registration step. Data resets when the backend
          restarts.
        </p>
      </div>
      <ReceiptForm
        businessId={businessId ? Number(businessId) : null}
        onSubmitted={(receipt) =>
          setReceipts((prev) => [receipt, ...prev].slice(0, 5))
        }
      />
      {receipts.length > 0 && (
        <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200">
          <h3 className="text-sm font-semibold text-slate-100">
            Recent receipts (this session)
          </h3>
          <ul className="space-y-1 text-xs text-slate-300">
            {receipts.map((r) => (
              <li
                key={r.id}
                className="flex items-center justify-between border-b border-slate-800/60 pb-1 last:border-b-0"
              >
                <span>
                  #{r.id} · {r.waste_type} · {r.quantity_tons} t
                </span>
                <span className="text-slate-500">
                  {r.facility_id} · {r.disposal_date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

