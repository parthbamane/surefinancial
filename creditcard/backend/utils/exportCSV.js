export function exportCSV(txns) {
  const rows = [
    ["Date", "Description", "Category", "Amount"],
    ...txns.map(t => [t.date, t.description, t.category, t.amount]),
  ];

  const csv = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "transactions.csv";
  a.click();
}
