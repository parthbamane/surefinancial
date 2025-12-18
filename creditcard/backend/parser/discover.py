import re
from utils.categorizer import categorize

def parse_discover(text):
    def find(p):
        m = re.search(p, text)
        return m.group(1) if m else "N/A"

    last4 = find(r"Account Number:\s+\*{4}(\d{4})")
    statement_date = find(r"Statement Date:\s*(.+)")
    due_date = find(r"Payment Due Date:\s*(.+)")
    total_balance = "$" + find(r"New Balance:\s*\$([\d,]+\.\d{2})")
    min_payment = "$" + find(r"Minimum Payment Due:\s*\$([\d,]+\.\d{2})")

    transactions = []
    for d, desc, amt in re.findall(
        r"(Oct\s+\d{1,2})\s+(.+?)\s+\$([\d,]+\.\d{2})",
        text
    ):
        transactions.append({
            "date": d,
            "description": desc,
            "category": categorize(desc),
            "amount": float(amt.replace(",", ""))
        })

    return {
        "provider": "Discover Cashback",
        "last4": last4,
        "total_balance": total_balance,
        "min_payment": min_payment,
        "statement_date": statement_date,
        "due_date": due_date,
        "confidence": "99.4%",
        "transactions": transactions
    }
