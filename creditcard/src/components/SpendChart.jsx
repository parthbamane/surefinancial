import { PieChart, Pie, Cell } from "recharts";

const COLORS = ["#2563eb", "#22c55e", "#f97316", "#8b5cf6", "#ef4444"];

export default function SpendChart({ txns }) {
  const summary = {};

  txns.forEach(t => {
    summary[t.category] = (summary[t.category] || 0) + t.amount;
  });

  const data = Object.entries(summary).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="font-semibold mb-4">Spend Analysis</h3>

      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={100}
          innerRadius={60}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>

      <ul className="mt-4 text-sm">
        {data.map((d, i) => (
          <li key={i} className="flex gap-2 items-center">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: COLORS[i % COLORS.length] }}
            />
            {d.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
