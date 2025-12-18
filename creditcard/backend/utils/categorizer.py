def categorize(description):
    d = description.lower()
    if "uber" in d or "ola" in d:
        return "Travel"
    if "netflix" in d or "prime" in d:
        return "Entertainment"
    if "amazon" in d:
        return "Shopping"
    if "starbucks" in d or "restaurant" in d:
        return "Dining"
    if "whole" in d or "mart" in d:
        return "Groceries"
    return "Other"
