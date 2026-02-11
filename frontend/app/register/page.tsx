"use client";

import { useState } from "react";
import { BusinessForm } from "../components/BusinessForm";
import { TierCard } from "../components/TierCard";
import type { Business } from "@/types";

export default function RegisterPage() {
  const [business, setBusiness] = useState<Business | null>(null);

  return (
    <div className="grid gap-6 md:grid-cols-[2fr,1.3fr]">
      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-100">
          Register a business
        </h2>
        <p className="mb-4 text-sm text-slate-300">
          Capture the core attributes needed to assign a waste service tier and
          expected monthly waste range. No authentication or persistence is
          required – this is an in-memory municipal sandbox.
        </p>
        <BusinessForm onRegistered={setBusiness} />
      </div>
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-100">
          Waste obligation result
        </h3>
        <TierCard business={business} />
      </div>
    </div>
  );
}

