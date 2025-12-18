import re
from utils.categorizer import categorize

def extract_last4(text):
    match = re.search(r"(\d{4})$", text)
    return match.group(1) if match else "0000"

def normalize_amount(value):
    return float(value.replace("$", "").replace(",", ""))

def build_transaction(date, desc, amount):
    return {
        "date": date,
        "description": desc,
        "category": categorize(desc),
        "amount": normalize_amount(amount)
    }
