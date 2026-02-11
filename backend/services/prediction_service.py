from __future__ import annotations

from typing import Dict, Any
import time

from storage import predictions, next_prediction_id
from services.gemini_service import estimate_waste_ai

def create_prediction_for_business(business_id: int, payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    Create and store a waste prediction for the given business.
    """
    ai_result = estimate_waste_ai(payload)

    prediction_id = next_prediction_id()
    record = {
        "id": prediction_id,
        "business_id": business_id,
        "predicted_min_tons": ai_result["predicted_min_tons"],
        "predicted_max_tons": ai_result["predicted_max_tons"],
        "source": ai_result.get("source", "unknown"),
        "raw_payload": payload,
        "created_at": time.time(),
    }
    predictions[prediction_id] = record
    return record

