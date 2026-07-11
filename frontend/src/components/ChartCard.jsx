import { useState } from "react";
import ChartView from "./ChartView";

function ChartCard({ data = [] }) {
  const [chartType, setChartType] = useState("bar");

  const chartButtons = [
    { id: "bar", label: "📊 Bar" },
    { id: "line", label: "📈 Line" },
    { id: "pie", label: "🥧 Pie" },
  ];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">

      {/* Header */}

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Visualization
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            AI generated visualization from your query results
          </p>
        </div>

        <div className="flex items-center gap-3">

          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
            ● Live
          </span>

          <button
            disabled
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400 transition hover:bg-white/10"
          >
            Export
          </button>

        </div>

      </div>

      {/* Chart Type Buttons */}

      <div className="mb-6 flex flex-wrap gap-3">

        {chartButtons.map((button) => (
          <button
            key={button.id}
            disabled={data.length === 0}
            onClick={() => setChartType(button.id)}
            className={`rounded-xl px-5 py-2 font-medium transition-all duration-300 ${
              chartType === button.id
                ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
                : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {button.label}
          </button>
        ))}

      </div>

      {/* Chart Container */}

      <div className="rounded-2xl border border-white/10 bg-[#0F172A] p-6">

        <ChartView
          data={data}
          chartType={chartType}
        />

      </div>

      {/* Footer */}

      <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">

        <div>
          Showing{" "}
          <span className="font-semibold text-indigo-300">
            {data.length}
          </span>{" "}
          records
        </div>

        <div>
          Current Chart :{" "}
          <span className="capitalize font-semibold text-purple-300">
            {chartType}
          </span>
        </div>

      </div>

    </div>
  );
}

export default ChartCard;