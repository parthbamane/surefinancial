import { useState } from "react";

export default function UploadBox({ onStart }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    const f = e.dataTransfer.files[0];
    if (f && f.type === "application/pdf") {
      setFile(f);
    } else {
      alert("Please upload a PDF file only");
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Box */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        className={`border-2 border-dashed rounded-xl p-12 text-center transition
          ${
            dragging
              ? "border-blue-500 bg-blue-50"
              : "border-blue-700 bg-white"
          }`}
      >
        <input
          type="file"
          accept="application/pdf"
          id="pdfUpload"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <label htmlFor="pdfUpload" className="cursor-pointer block">
          <p className="text-lg font-semibold">Upload Statement PDF</p>
          <p className="text-gray-500 mt-2">
            Drag & drop or click to upload
          </p>
        </label>

        {file && (
          <p className="mt-4 text-sm text-gray-600">
            Selected file:{" "}
            <span className="font-medium">{file.name}</span>
          </p>
        )}
      </div>

      {/* ✅ START BUTTON WITH BORDER */}
      <div className="text-center">
        <button
          onClick={() => onStart(file)}
          disabled={!file}
          className={`
            px-6 py-2 rounded-lg font-medium transition
            border-2
            ${
              file
                ? "border-gray-900 bg-blue-600 text-white hover:bg-blue-700 hover:border-blue-600 cursor-pointer"
                : "border-gray-900 bg-gray-200 text-gray-500 cursor-not-allowed"
            }
          `}
        >
          ▶ START
        </button>
      </div>
    </div>
  );
}
