from __future__ import annotations

from typing import Dict, Any

from fastapi import APIRouter, HTTPException

from storage import (
    businesses,
    get_business_receipts,
    get_latest_prediction_range,
    compliance_reports,
    next_report_id,
)
from services.compliance_service import evaluate_compliance


router = APIRouter(prefix="/compliance", tags=["compliance"])


@router.get("/{business_id}", summary="Get compliance view for a business")
def get_compliance_summary(business_id: int) -> Dict[str, Any]:
    if business_id not in businesses:
        raise HTTPException(status_code=404, detail="Business not found")

    prediction_range = get_latest_prediction_range(business_id)
    if prediction_range is None:
        raise HTTPException(status_code=400, detail="No prediction available for this business")

    predicted_min, predicted_max = prediction_range
    receipts = get_business_receipts(business_id)

    summary = evaluate_compliance(predicted_min, predicted_max, receipts)

    report_id = next_report_id()
    record = {
        "id": report_id,
        "business_id": business_id,
        **summary,
    }
    compliance_reports[report_id] = record

    business = businesses[business_id]

    return {
        "business": {
            "id": business_id,
            "name": business["name"],
            "business_type": business["business_type"],
            "size": business["size"],
            "tier": business["tier"],
        },
        "prediction": {
            "predicted_min_tons": summary["predicted_min_tons"],
            "predicted_max_tons": summary["predicted_max_tons"],
        },
        "reported_total_tons": summary["reported_total_tons"],
        "risk_level": summary["risk_level"],
        "compliance_score": summary["compliance_score"],
        "recommendation": summary["recommendation"],
    }

