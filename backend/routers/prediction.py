from __future__ import annotations

from typing import Dict, Any

from fastapi import APIRouter
from pydantic import BaseModel, Field

from services.prediction_service import create_prediction_for_business


router = APIRouter(prefix="/prediction", tags=["prediction"])


class PredictionRequest(BaseModel):
    business_id: int = Field(..., example=1)
    business_type: str
    size: str
    description: str
    tier: str


@router.post("", summary="Create a new waste prediction for a business")
def create_prediction(payload: PredictionRequest) -> Dict[str, Any]:
    return create_prediction_for_business(payload.business_id, payload.dict())

