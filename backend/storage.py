from typing import Dict, List, Tuple

"""
In-memory mock storage for the Saafir prototype.

This module intentionally uses simple module-level dictionaries/lists so
the app can run without any external database. Data will be lost when
the process restarts – perfect for a hackathon demo.
"""


Business = Dict[str, object]
Receipt = Dict[str, object]
Prediction = Dict[str, object]
ComplianceReport = Dict[str, object]


businesses: Dict[int, Business] = {}
receipts: Dict[int, Receipt] = {}
predictions: Dict[int, Prediction] = {}
compliance_reports: Dict[int, ComplianceReport] = {}


_business_id_counter = 0
_receipt_id_counter = 0
_prediction_id_counter = 0
_report_id_counter = 0


def next_business_id() -> int:
    global _business_id_counter
    _business_id_counter += 1
    return _business_id_counter


def next_receipt_id() -> int:
    global _receipt_id_counter
    _receipt_id_counter += 1
    return _receipt_id_counter


def next_prediction_id() -> int:
    global _prediction_id_counter
    _prediction_id_counter += 1
    return _prediction_id_counter


def next_report_id() -> int:
    global _report_id_counter
    _report_id_counter += 1
    return _report_id_counter


def get_business_receipts(business_id: int) -> List[Receipt]:
    return [r for r in receipts.values() if r.get("business_id") == business_id]


def get_business_predictions(business_id: int) -> List[Prediction]:
    return [p for p in predictions.values() if p.get("business_id") == business_id]


def get_latest_prediction_range(business_id: int) -> Tuple[float, float] | None:
    business_preds = get_business_predictions(business_id)
    if not business_preds:
        return None
    latest = max(business_preds, key=lambda p: p.get("created_at", 0))
    return float(latest["predicted_min_tons"]), float(latest["predicted_max_tons"])

