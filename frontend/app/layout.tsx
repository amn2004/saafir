import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Saafir – Municipal Waste Compliance",
  description: "Hackathon prototype for municipal waste prevention and compliance auditing.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6">
          <header className="mb-6 flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-emerald-400">
                Saafir
              </h1>
              <p className="text-sm text-slate-300">
                Municipal Waste Compliance &amp; Prevention System
              </p>
            </div>
            <nav className="flex gap-3 text-sm text-slate-200">
              <a href="/" className="rounded px-2 py-1 hover:bg-slate-800">
                Overview
              </a>
              <a href="/register" className="rounded px-2 py-1 hover:bg-slate-800">
                Register Business
              </a>
              <a href="/obligation" className="rounded px-2 py-1 hover:bg-slate-800">
                Waste Obligation
              </a>
              <a href="/upload" className="rounded px-2 py-1 hover:bg-slate-800">
                Upload Receipts
              </a>
              <a href="/dashboard" className="rounded px-2 py-1 hover:bg-slate-800">
                Compliance Dashboard
              </a>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="mt-6 border-t border-slate-800 pt-3 text-xs text-slate-500">
            Hackathon prototype – in-memory only, no persistence.
          </footer>
        </div>
      </body>
    </html>
  );
}

