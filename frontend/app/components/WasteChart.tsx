"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Props = {
  predictedMin: number | null;
  reportedTotal: number | null;
};

export function WasteChart({ predictedMin, reportedTotal }: Props) {
  if (predictedMin == null || reportedTotal == null) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/40 p-5 text-sm text-slate-300">
        When prediction and reported data are available, a quick bar chart will
        appear here to help compare expected vs reported waste.
      </div>
    );
  }

  const data = [
    { name: "Predicted min", tons: predictedMin },
    { name: "Reported total", tons: reportedTotal },
  ];

  return (
    <div className="h-64 rounded-lg border border-slate-800 bg-slate-900/70 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="name" stroke="#cbd5f5" />
          <YAxis stroke="#cbd5f5" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#020617",
              borderColor: "#1e293b",
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Bar dataKey="tons" fill="#22c55e" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

