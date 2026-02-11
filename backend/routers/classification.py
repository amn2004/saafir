from __future__ import annotations

from typing import Dict, Any

from fastapi import APIRouter
from pydantic import BaseModel, Field

from services.gemini_service import classify_business_ai


router = APIRouter(prefix="/classification", tags=["classification"])


class ClassificationRequest(BaseModel):
    business_type: str = Field(..., example="Restaurant")
    size: str = Field(..., example="medium")
    description: str = Field(..., example="High-volume takeaway restaurant")


@router.post("", summary="Classify a business into a waste tier")
def classify_business(payload: ClassificationRequest) -> Dict[str, Any]:
    return classify_business_ai(payload.dict())

