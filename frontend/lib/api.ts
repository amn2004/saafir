import type { Business, Receipt, ComplianceSummary } from "@/types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed with status ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function registerBusiness(input: {
  name: string;
  business_type: string;
  size: string;
  description: string;
}): Promise<Business> {
  const res = await fetch(`${API_BASE}/businesses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return handleResponse<Business>(res);
}

export async function fetchBusiness(id: number): Promise<Business> {
  const res = await fetch(`${API_BASE}/businesses/${id}`, {
    cache: "no-store",
  });
  return handleResponse<Business>(res);
}

export async function submitReceipt(input: {
  business_id: number;
  waste_type: string;
  quantity_tons: number;
  facility_id: string;
  disposal_date: string;
}): Promise<Receipt> {
  const res = await fetch(`${API_BASE}/receipts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return handleResponse<Receipt>(res);
}

export async function fetchCompliance(
  businessId: number,
): Promise<ComplianceSummary> {
  const res = await fetch(`${API_BASE}/compliance/${businessId}`, {
    cache: "no-store",
  });
  return handleResponse<ComplianceSummary>(res);
}

