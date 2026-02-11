from __future__ import annotations

from typing import Dict, Any, List, Tuple


def evaluate_compliance(
    predicted_min_tons: float,
    predicted_max_tons: float,
    reported_receipts: List[Dict[str, Any]],
) -> Dict[str, Any]:
    """
    Simple rule-based anomaly detection and compliance scoring.

    Rules:
    - If reported < 40% of predicted_min => high risk
    - If 40–70% of predicted_min        => medium risk
    - Otherwise                         => compliant
    """
    reported_total = sum(float(r.get("quantity_tons", 0.0)) for r in reported_receipts)

    threshold_low = 0.4 * predicted_min_tons
    threshold_mid = 0.7 * predicted_min_tons

    if reported_total < threshold_low:
        risk_level = "high"
        compliance_score = 30
        recommendation = (
            "Reported disposal is far below expected range. "
            "Investigate undocumented disposal routes or under-reporting."
        )
    elif reported_total < threshold_mid:
        risk_level = "medium"
        compliance_score = 60
        recommendation = (
            "Reported disposal is moderately below expectations. "
            "Request additional clarification or supporting documentation."
        )
    else:
        risk_level = "low"
        compliance_score = 95
        recommendation = (
            "Reported disposal appears consistent with expected generation. "
            "Maintain current monitoring level."
        )

    return {
        "predicted_min_tons": round(predicted_min_tons, 2),
        "predicted_max_tons": round(predicted_max_tons, 2),
        "reported_total_tons": round(reported_total, 2),
        "risk_level": risk_level,
        "compliance_score": compliance_score,
        "recommendation": recommendation,
    }

