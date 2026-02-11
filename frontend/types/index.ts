export type Business = {
  id: number;
  name: string;
  business_type: string;
  size: string;
  description: string;
  tier: string;
  tier_rationale?: string | null;
  disposal_option: string;
  predicted_min_tons?: number | null;
  predicted_max_tons?: number | null;
};

export type Receipt = {
  id: number;
  business_id: number;
  waste_type: string;
  quantity_tons: number;
  facility_id: string;
  disposal_date: string;
};

export type ComplianceSummary = {
  business: {
    id: number;
    name: string;
    business_type: string;
    size: string;
    tier: string;
  };
  prediction: {
    predicted_min_tons: number;
    predicted_max_tons: number;
  };
  reported_total_tons: number;
  risk_level: "low" | "medium" | "high";
  compliance_score: number;
  recommendation: string;
};

