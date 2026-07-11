import { useMemo, useState } from "react";

function ResultsTable({ rows = [] }) {
  const [search, setSearch] = useState("");

  // Safe column extraction
  const columns = rows.length ? Object.keys(rows[0]) : [];

  // Always call hooks
  const filteredRows = useMemo(() => {
    if (!search.trim()) return rows;

    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [rows, search]);

  // Empty State
  if (!rows.length) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-16 text-center backdrop-blur-xl shadow-2xl">
        <div className="mb-6 text-6xl">📊</div>

        <h2 className="text-2xl font-semibold text-white">
          No Results Yet
        </h2>

        <p className="mt-3 text-slate-400">
          Ask the AI a question to see your query results here.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">

      {/* Header */}

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Results
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Query results returned by the AI
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">

          <input
            type="text"
            placeholder="Search results..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#111827] px-4 py-2 text-white outline-none transition focus:border-indigo-500"
          />

          <div className="rounded-xl bg-indigo-500/20 px-4 py-2 text-sm font-medium text-indigo-300">
            {filteredRows.length} Records
          </div>

        </div>

      </div>

      {/* Table */}

      <div className="overflow-x-auto rounded-2xl border border-white/10">

        <table className="min-w-full">

          <thead className="sticky top-0 bg-[#111827]">

            <tr>

              <th className="border-b border-white/10 px-4 py-3 text-left text-indigo-300">
                #
              </th>

              {columns.map((column) => (
                <th
                  key={column}
                  className="border-b border-white/10 px-4 py-3 text-left font-semibold text-indigo-300"
                >
                  {column}
                </th>
              ))}

            </tr>

          </thead>

          <tbody>

            {filteredRows.map((row, index) => (
              <tr
                key={index}
                className="border-b border-white/5 transition hover:bg-white/5"
              >

                <td className="px-4 py-3 text-slate-500">
                  {index + 1}
                </td>

                {columns.map((column) => (
                  <td
                    key={column}
                    className="whitespace-nowrap px-4 py-3 text-slate-300"
                  >
                    {String(row[column])}
                  </td>
                ))}

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Footer */}

      <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">

        <span>
          Showing{" "}
          <span className="font-semibold text-indigo-300">
            {filteredRows.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-indigo-300">
            {rows.length}
          </span>{" "}
          records
        </span>

        <span>
          {columns.length} Columns
        </span>

      </div>

    </div>
  );
}

export default ResultsTable;