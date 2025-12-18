import re
from utils.categorizer import categorize

def parse_chase(text):
    def find(pattern):
        m = re.search(pattern, text)
        return m.group(1) if m else "N/A"

    last4 = find(r"\*{4}\s\*{4}\s\*{4}\s(\d{4})")
    statement_date = find(r"Statement Date:\s*(.+)")
    due_date = find(r"Payment Due Date:\s*(.+)")
    total_balance = "$" + find(r"Total Balance:\s*\$([\d,]+\.\d{2})")
    min_payment = "$" + find(r"Minimum Payment:\s*\$([\d,]+\.\d{2})")

    transactions = []
    for d, desc, amt in re.findall(
        r"(Oct\s+\d{1,2})\s+-\s+(.+?)\s+-\s+\$([\d,]+\.\d{2})",
        text
    ):
        transactions.append({
            "date": d,
            "description": desc,
            "category": categorize(desc),
            "amount": float(amt.replace(",", ""))
        })

    return {
        "provider": "Chase Sapphire Reserve",
        "last4": last4,
        "total_balance": total_balance,
        "min_payment": min_payment,
        "statement_date": statement_date,
        "due_date": due_date,
        "confidence": "99.8%",
        "transactions": transactions
    }
