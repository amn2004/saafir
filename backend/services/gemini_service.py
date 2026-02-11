import os
from typing import Dict, Any, Tuple

try:
    import google.generativeai as genai  # type: ignore
except Exception:  # pragma: no cover - library may not be installed
    genai = None  # type: ignore


GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")


def _configure_gemini() -> None:
    if GEMINI_API_KEY and genai is not None:
        genai.configure(api_key=GEMINI_API_KEY)


def classify_business_ai(payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    Use Gemini (or fallback logic) to classify a business into Tier 1/2/3
    based on description and size.
    """
    description: str = payload.get("description", "")
    business_type: str = payload.get("business_type", "")
    size: str = payload.get("size", "")

    # Fallback if Gemini is not configured
    if not GEMINI_API_KEY or genai is None:
        return _fallback_classification(description, business_type, size)

    _configure_gemini()

    system_prompt = (
        "You are an environmental compliance assistant for a municipality.\n"
        "Classify the business into waste service obligation tiers:\n"
        "- Tier 1: Very large / high waste generators\n"
        "- Tier 2: Medium generators\n"
        "- Tier 3: Small generators\n\n"
        "Respond ONLY with valid JSON in the following schema:\n"
        "{\n"
        '  \"tier\": \"Tier 1\" | \"Tier 2\" | \"Tier 3\",\n'
        '  \"rationale\": \"short explanation\"\n'
        "}\n"
    )

    user_payload = {
        "business_type": business_type,
        "size": size,
        "description": description,
    }

    prompt = f"{system_prompt}\nBusiness payload:\n{user_payload}"

    try:
        model = genai.GenerativeModel(GEMINI_MODEL)  # type: ignore[union-attr]
        response = model.generate_content(prompt)
        text = response.text or ""
    except Exception:
        return _fallback_classification(description, business_type, size)

    import json

    try:
        data = json.loads(text)
        tier = str(data.get("tier", "")).strip()
        rationale = str(data.get("rationale", "")).strip()
        if tier not in {"Tier 1", "Tier 2", "Tier 3"}:
            raise ValueError("Invalid tier from model")
        return {"tier": tier, "rationale": rationale}
    except Exception:
        return _fallback_classification(description, business_type, size)


def estimate_waste_ai(payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    Use Gemini (or fallback logic) to estimate expected monthly waste output
    in tons as a range [min, max].
    """
    description: str = payload.get("description", "")
    business_type: str = payload.get("business_type", "")
    size: str = payload.get("size", "")
    tier: str = payload.get("tier", "")

    if not GEMINI_API_KEY or genai is None:
        min_tons, max_tons = _fallback_estimation(business_type, size, tier)
        return {
            "predicted_min_tons": min_tons,
            "predicted_max_tons": max_tons,
            "source": "fallback",
        }

    _configure_gemini()

    system_prompt = (
        "You are an environmental data assistant.\n"
        "Estimate the expected MONTHLY solid waste output in metric tons "
        "for the given business. Provide a conservative MIN and MAX.\n\n"
        "Respond ONLY with JSON:\n"
        "{\n"
        "  \"predicted_min_tons\": number,\n"
        "  \"predicted_max_tons\": number,\n"
        "  \"rationale\": \"short explanation\"\n"
        "}\n"
    )

    user_payload = {
        "business_type": business_type,
        "size": size,
        "description": description,
        "tier": tier,
    }

    prompt = f"{system_prompt}\nBusiness payload:\n{user_payload}"

    try:
        model = genai.GenerativeModel(GEMINI_MODEL)  # type: ignore[union-attr]
        response = model.generate_content(prompt)
        text = response.text or ""
    except Exception:
        min_tons, max_tons = _fallback_estimation(business_type, size, tier)
        return {
            "predicted_min_tons": min_tons,
            "predicted_max_tons": max_tons,
            "source": "fallback",
        }

    import json

    try:
        data = json.loads(text)
        min_tons = float(data.get("predicted_min_tons", 0.0))
        max_tons = float(data.get("predicted_max_tons", max(min_tons * 1.5, 1.0)))
        if max_tons < min_tons:
            max_tons = min_tons * 1.5
        return {
            "predicted_min_tons": min_tons,
            "predicted_max_tons": max_tons,
            "source": "gemini",
        }
    except Exception:
        min_tons, max_tons = _fallback_estimation(business_type, size, tier)
        return {
            "predicted_min_tons": min_tons,
            "predicted_max_tons": max_tons,
            "source": "fallback",
        }


def _fallback_classification(description: str, business_type: str, size: str) -> Dict[str, Any]:
    """
    Simple rule-based tier classification when Gemini is unavailable.
    """
    text = f"{description} {business_type}".lower()
    size_norm = size.lower()

    # Heuristic based on size and activity
    if any(k in text for k in ["industrial", "factory", "plant", "hospital", "mall"]):
        tier = "Tier 1"
    elif any(k in text for k in ["restaurant", "hotel", "supermarket", "grocery"]):
        tier = "Tier 2"
    else:
        tier = "Tier 3"

    if size_norm in {"large", "very large"}:
        tier = "Tier 1"
    elif size_norm in {"medium"} and tier == "Tier 3":
        tier = "Tier 2"

    rationale = "Rule-based classification used because Gemini API is not configured."
    return {"tier": tier, "rationale": rationale}


def _fallback_estimation(
    business_type: str,
    size: str,
    tier: str,
) -> Tuple[float, float]:
    """
    Simple deterministic waste range estimation when Gemini is unavailable.
    """
    size_factor_map = {
        "micro": 0.5,
        "small": 1.0,
        "medium": 2.0,
        "large": 4.0,
        "very large": 6.0,
    }
    base = size_factor_map.get(size.lower(), 1.5)

    tier_factor = {"Tier 1": 3.0, "Tier 2": 2.0, "Tier 3": 1.0}.get(tier, 1.5)

    min_tons = round(base * tier_factor, 2)
    max_tons = round(min_tons * 1.8, 2)
    return min_tons, max_tons

