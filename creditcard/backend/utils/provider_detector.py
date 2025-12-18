def detect_provider(text: str):
    t = text.lower()

    if "chase" in t:
        return "chase"
    if "american express" in t or "amex" in t:
        return "amex"
    if "citibank" in t or "citi" in t:
        return "citi"
    if "capital one" in t:
        return "capitalone"
    if "discover" in t:
        return "discover"

    return "unknown"
