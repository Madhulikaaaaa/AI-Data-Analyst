import { useState } from "react";
import api from "../services/api";

function Upload({ setUploadInfo }) {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please choose a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {
      const response = await api.post("/upload", formData);

      setResult(response.data);

      // Send upload information to Dashboard
      if (setUploadInfo) {
        setUploadInfo(response.data);
      }
    } catch (error) {
      console.error(error);
      alert("Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Upload Area */}

      <label
        htmlFor="csv-upload"
        className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/10 bg-white/5 p-8 transition-all duration-300 hover:border-indigo-400 hover:bg-white/10"
      >
        <div className="text-5xl transition group-hover:scale-110">
          📂
        </div>

        <p className="mt-4 text-lg font-medium text-slate-200">
          Click to choose a CSV
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Drag & Drop supported
        </p>

        <input
          id="csv-upload"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />
      </label>

      {/* Selected File */}

      {file && (
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-4 backdrop-blur-lg">
          <p className="text-sm text-slate-300">
            Selected File
          </p>

          <p className="mt-1 font-medium text-white break-all">
            📄 {file.name}
          </p>

          <p className="text-sm text-slate-400">
            {(file.size / 1024).toFixed(2)} KB
          </p>
        </div>
      )}

      {/* Upload Button */}

      <button
        onClick={handleUpload}
        disabled={loading || !file}
        className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Dataset"}
      </button>

      {/* Upload Summary */}

      {result && (
        <div className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-emerald-400">
              ✅ Upload Successful
            </h3>

            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300">
              Ready
            </span>
          </div>

          {/* Stats */}

          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-white/10 bg-[#111827] p-4">
              <p className="text-sm text-slate-400">
                Table Name
              </p>

              <p className="mt-1 break-all font-semibold text-white">
                {result.table_name}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#111827] p-4">
              <p className="text-sm text-slate-400">
                Rows
              </p>

              <p className="mt-1 text-2xl font-bold text-indigo-400">
                {result.rows}
              </p>
            </div>

          </div>

          {/* Columns */}

          <div>
            <p className="mb-3 text-sm font-medium text-slate-300">
              Columns ({result.columns.length})
            </p>

            <div className="flex flex-wrap gap-2">
              {result.columns.map((col) => (
                <span
                  key={col}
                  className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-200"
                >
                  {col}
                </span>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default Upload;