export default function AnalysisHeader({ onReset }) {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-semibold">Analysis Results</h1>
      <button
        onClick={onReset}
        className="text-gray-600 hover:text-black flex items-center gap-2"
      >
        🔄 Scan Another
      </button>
    </div>
  );
}
