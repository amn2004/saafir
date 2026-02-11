"use client";

import { useState } from "react";
import { registerBusiness } from "@/lib/api";
import type { Business } from "@/types";

type Props = {
  onRegistered(business: Business): void;
};

export function BusinessForm({ onRegistered }: Props) {
  const [form, setForm] = useState({
    name: "",
    business_type: "",
    size: "medium",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // Note: We combine business_type into description if the backend only expects description
      // or send it as is if your backend logic was updated.
      const business = await registerBusiness({
        ...form,
        description: `${form.business_type} - ${form.description}` 
      });
      onRegistered(business);
    } catch (err) {
      console.error(err);
      setError("Failed to register business. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-5"
    >
      <div>
        <label className="block text-sm font-medium text-slate-200">
          Business name
        </label>
        <input
          type="text"
          className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-200">
            Business type
          </label>
          <input
            type="text"
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
            placeholder="Restaurant, supermarket, factory..."
            value={form.business_type}
            onChange={(e) =>
              setForm({ ...form, business_type: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200">
            Size
          </label>
          <select
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
            value={form.size}
            onChange={(e) => setForm({ ...form, size: e.target.value })}
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-200">
          Activity description
        </label>
        <textarea
          className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 focus:border-emerald-500 focus:outline-none"
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <p className="mt-1 text-xs text-slate-400">
          Used by the AI auditor to classify the waste tier and expected waste
          generation.
        </p>
      </div>
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
      >
        {loading ? "Registering..." : "Register business"}
      </button>
    </form>
  );
}