import { useState } from "react";
import { api } from "../api/client";

import ProviderSelect from "../components/ProviderSelect";
import UploadBox from "../components/UploadBox";
import Loading from "../components/Loading";
import AnalysisHeader from "../components/AnalysisHeader";
import ResultSummary from "../components/ResultSummary";
import TransactionsTable from "../components/TransactionsTable";
import Tabs from "../components/Tabs";
import SpendChart from "../components/SpendChart";
import { exportCSV } from "../../backend/utils/exportCSV";

export default function Dashboard() {
  const [provider, setProvider] = useState("chase");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("transactions");
  const [error, setError] = useState(null);

  const handleStart = async (file) => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setData(null);

    const form = new FormData();
    form.append("provider", provider);
    form.append("file", file);

    try {
      const res = await api.post("/parse", form);

      setTimeout(() => {
        setData(res.data);
        setLoading(false);
      }, 4000);
    } catch (err) {
      setError(err.response?.data?.detail || "Parsing failed");
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (

    <div className="min-h-screen bg-blue-200">
      
      {/* 📤 UPLOAD SCREEN */}
      {!data && (
        <div className="p-8 space-y-6 max-w-5xl mx-auto">
          <ProviderSelect
            provider={provider}
            setProvider={setProvider}
          />

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded">
              {error}
            </div>
          )}

          <UploadBox onStart={handleStart} />
        </div>
      )}

      {/* 📊 RESULT SCREEN */}
      {data && (
        <div className="max-w-7xl mx-auto p-8 space-y-6">
          <AnalysisHeader onReset={() => setData(null)} />
          <ResultSummary data={data} />

          <div className="flex justify-between items-center">
            <Tabs tab={tab} setTab={setTab} />

            <div className="flex gap-2">
              <button
                onClick={() =>
                  navigator.clipboard.writeText(
                    JSON.stringify(data, null, 2)
                  )
                }
                className="border px-3 py-1 rounded"
              >
                📋 Copy
              </button>

              <button
                onClick={() => exportCSV(data.transactions)}
                className="border px-3 py-1 rounded"
              >
                ⬇ CSV
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              {tab === "transactions" ? (
                <TransactionsTable txns={data.transactions} />
              ) : (
                <pre className="bg-white p-6 rounded-xl shadow text-xs overflow-auto">
                  {JSON.stringify(data, null, 2)}
                </pre>
              )}
            </div>

            <SpendChart txns={data.transactions} />
          </div>
        </div>
      )}
    </div>
  );
}
