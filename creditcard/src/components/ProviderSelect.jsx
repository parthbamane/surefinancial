const providers = [
  { id: "chase", label: "CHASE" },
  { id: "amex", label: "AMEX" },
  { id: "citi", label: "CITI" },
  { id: "capitalone", label: "CAPITALONE" },
  { id: "discover", label: "DISCOVER" }
];

export default function ProviderSelect({ provider, setProvider }) {
  return (
    <div className="flex justify-center gap-4">
      {providers.map((p) => {
        const isActive = provider === p.id;

        return (
          <button
            key={p.id}
            onClick={() => setProvider(p.id)}
            className={`
              px-5 py-2 rounded-lg font-medium border
              cursor-pointer                     /* 👈 HAND CURSOR */
              transition-all duration-200 ease-in-out
              ${
                isActive
                  ? "bg-blue-600 text-white border-blue-600 scale-105"
                  : "bg-white text-gray-700 border-gray-300"
              }
              hover:bg-gray-100
              hover:scale-105
              active:scale-95
            `}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
