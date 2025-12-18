export default function SummaryCard({ data }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex justify-between">
      <div>
        <h2 className="text-xl font-semibold">{data.provider}</h2>
        <p className="text-gray-500">**** **** **** {data.last4}</p>

        <div className="mt-4 space-y-1">
          <p>Total Balance: <b>{data.total_balance}</b></p>
          <p>Min Payment: <b>{data.min_payment}</b></p>
          <p>Statement Date: {data.statement_date}</p>
          <p>Due Date: <span className="text-red-500">{data.due_date}</span></p>
        </div>
      </div>

      <span className="text-green-600 font-semibold">
        {data.confidence} Confidence
      </span>
    </div>
  );
}
