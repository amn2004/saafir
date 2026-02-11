from __future__ import annotations

from typing import Dict, Any

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from storage import businesses, next_business_id
from services.gemini_service import classify_business_ai
from services.prediction_service import create_prediction_for_business


router = APIRouter(prefix="/businesses", tags=["businesses"])


class BusinessCreate(BaseModel):
    name: str = Field(..., example="Green Leaf Restaurant")
    business_type: str = Field(..., example="Restaurant")
    size: str = Field(..., example="medium", description="Size bucket: small/medium/large")
    description: str = Field(..., example="High-traffic restaurant in city center")


class BusinessOut(BaseModel):
    id: int
    name: str
    business_type: str
    size: str
    description: str
    tier: str
    tier_rationale: str | None = None
    disposal_option: str
    predicted_min_tons: float | None = None
    predicted_max_tons: float | None = None


@router.post("", response_model=BusinessOut)
def register_business(payload: BusinessCreate) -> Dict[str, Any]:
    """
    Register a business and immediately classify its waste tier and
    create an expected waste prediction range.
    """
    business_id = next_business_id()

    classification = classify_business_ai(
        {
            "description": payload.description,
            "business_type": payload.business_type,
            "size": payload.size,
        }
    )
    tier = classification.get("tier", "Tier 3")
    rationale = classification.get("rationale")

    # Simplified disposal logic based on tier
    if tier == "Tier 1":
        disposal_option = "Contracted licensed waste service provider (mandatory)"
    elif tier == "Tier 2":
        disposal_option = "Contracted provider or registered self-transport (requires receipts)"
    else:
        disposal_option = "Community drop-off / small generator program"

    prediction = create_prediction_for_business(
        business_id,
        {
            "description": payload.description,
            "business_type": payload.business_type,
            "size": payload.size,
            "tier": tier,
        },
    )

    record: Dict[str, Any] = {
        "id": business_id,
        "name": payload.name,
        "business_type": payload.business_type,
        "size": payload.size,
        "description": payload.description,
        "tier": tier,
        "tier_rationale": rationale,
        "disposal_option": disposal_option,
        "predicted_min_tons": prediction["predicted_min_tons"],
        "predicted_max_tons": prediction["predicted_max_tons"],
    }

    businesses[business_id] = record
    return record


@router.get("/{business_id}", response_model=BusinessOut)
def get_business(business_id: int) -> Dict[str, Any]:
    if business_id not in businesses:
        raise HTTPException(status_code=404, detail="Business not found")
    return businesses[business_id]

