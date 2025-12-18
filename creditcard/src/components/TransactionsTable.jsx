export default function TransactionsTable({ txns }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="text-lg font-semibold mb-4">
        Extracted Transactions
      </h3>

      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b text-left text-gray-600 text-sm">
            <th className="pb-2">DATE</th>
            <th className="pb-2">DESCRIPTION</th>
            <th className="pb-2">CATEGORY</th>
            <th className="pb-2 text-right">AMOUNT</th>
          </tr>
        </thead>

        <tbody>
          {txns.map((t, i) => (
            <tr
              key={i}
              className="border-b last:border-b-0 text-sm"
            >
              <td className="py-3">{t.date}</td>

              <td className="py-3 font-medium">
                {t.description}
              </td>

              {/* ✅ FIXED CATEGORY */}
              <td className="py-3 text-gray-700">
                {t.category}
              </td>

              <td className="py-3 text-right font-semibold">
                ${t.amount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
