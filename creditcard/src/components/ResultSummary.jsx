export default function ResultSummary({ data }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex justify-between">
      <div>
        <h2 className="text-xl font-semibold">{data.provider}</h2>
        <p className="text-gray-500">**** **** **** {data.last4}</p>

        <div className="grid grid-cols-4 gap-10 mt-6">
          <div>
            <p className="text-xs text-gray-500">TOTAL BALANCE</p>
            <p className="text-2xl font-bold">{data.total_balance}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">MIN PAYMENT</p>
            <p className="text-2xl font-bold text-orange-500">
              {data.min_payment}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">STATEMENT DATE</p>
            <p className="font-medium">{data.statement_date}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">DUE DATE</p>
            <p className="font-medium text-red-500">
              {data.due_date}
            </p>
          </div>
        </div>
      </div>

      <span className="h-fit px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
        {data.confidence} Confidence
      </span>
    </div>
  );
}
