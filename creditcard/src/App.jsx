import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-500 border-b px-8 py-4 flex justify-between">
        <h1 className="text-xl font-bold text-black">
          Credit Card Statement Parser
        </h1>
      </nav>

      <Dashboard />
    </div>
  );
}
