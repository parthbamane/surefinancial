export default function Tabs({ tab, setTab }) {
  return (
    <div className="flex gap-6 border-b mb-4">
      {["transactions", "json"].map(t => (
        <button
          key={t}
          onClick={() => setTab(t)}
          className={`pb-2 font-medium ${
            tab === t
              ? "border-b-2 border-blue-500"
              : "text-gray-500"
          }`}
        >
          {t === "transactions" ? "Transactions" : "Raw JSON"}
        </button>
      ))}
    </div>
  );
}
