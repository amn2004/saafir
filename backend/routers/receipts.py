from __future__ import annotations

from typing import Dict, Any

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from storage import receipts, next_receipt_id


router = APIRouter(prefix="/receipts", tags=["receipts"])


class ReceiptCreate(BaseModel):
    business_id: int = Field(..., example=1)
    waste_type: str = Field(..., example="mixed municipal solid waste")
    quantity_tons: float = Field(..., example=2.5)
    facility_id: str = Field(..., example="LANDFILL-001")
    disposal_date: str = Field(..., example="2026-02-11")


class ReceiptOut(ReceiptCreate):
    id: int


@router.post("", response_model=ReceiptOut)
def submit_receipt(payload: ReceiptCreate) -> Dict[str, Any]:
    """
    Store receipt metadata only (no file upload for prototype).
    """
    receipt_id = next_receipt_id()
    record: Dict[str, Any] = {
        "id": receipt_id,
        **payload.dict(),
    }
    receipts[receipt_id] = record
    return record


@router.get("/by-business/{business_id}")
def list_receipts_for_business(business_id: int) -> Dict[str, Any]:
    data = [r for r in receipts.values() if r.get("business_id") == business_id]
    if not data:
        # For UX, still return empty list with 200
        return {"business_id": business_id, "receipts": []}
    return {"business_id": business_id, "receipts": data}

