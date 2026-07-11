import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function ChartView({ data, chartType = "bar" }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-[400px] items-center justify-center text-slate-400">
        No data available
      </div>
    );
  }

  // Find first string column for X-axis
  const xKey =
    Object.keys(data[0]).find((key) => typeof data[0][key] === "string") ||
    Object.keys(data[0])[0];

  // Find first numeric column for Y-axis
  const yKey =
    Object.keys(data[0]).find((key) => typeof data[0][key] === "number") ||
    Object.keys(data[0])[1];

  const COLORS = [
    "#6366F1",
    "#8B5CF6",
    "#EC4899",
    "#06B6D4",
    "#10B981",
    "#F59E0B",
    "#EF4444",
  ];

  // BAR CHART
  if (chartType === "bar") {
    return (
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
          <XAxis dataKey={xKey} stroke="#CBD5E1" />
          <YAxis stroke="#CBD5E1" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0F172A",
              border: "1px solid #334155",
              borderRadius: "12px",
            }}
          />
          <Bar
            dataKey={yKey}
            fill="#6366F1"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // LINE CHART
  if (chartType === "line") {
    return (
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
          <XAxis dataKey={xKey} stroke="#CBD5E1" />
          <YAxis stroke="#CBD5E1" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0F172A",
              border: "1px solid #334155",
              borderRadius: "12px",
            }}
          />
          <Line
            type="monotone"
            dataKey={yKey}
            stroke="#8B5CF6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  // PIE CHART
  if (chartType === "pie") {
    return (
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={data}
            dataKey={yKey}
            nameKey={xKey}
            cx="50%"
            cy="50%"
            outerRadius={130}
            innerRadius={70}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: "#0F172A",
              border: "1px solid #334155",
              borderRadius: "12px",
            }}
          />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  return null;
}

export default ChartView;