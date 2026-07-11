function StatsCards({ uploadInfo, answer }) {
  const stats = [
    {
      title: "Rows",
      value: uploadInfo?.rows ?? "--",
      color: "text-indigo-400",
      icon: "📄",
    },
    {
      title: "Columns",
      value: uploadInfo?.columns?.length ?? "--",
      color: "text-violet-400",
      icon: "📊",
    },
    {
      title: "Table",
      value: uploadInfo?.table_name ?? "--",
      color: "text-cyan-400",
      icon: "🗂️",
    },
    {
      title: "Status",
      value: answer ? "Ready" : "Waiting",
      color: answer ? "text-emerald-400" : "text-amber-400",
      icon: answer ? "🟢" : "🟡",
    },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-2xl transition hover:border-indigo-500/30 hover:bg-white/10"
        >
          <div className="flex items-center justify-between">
            <span className="text-3xl">{stat.icon}</span>

            <span className="text-xs uppercase tracking-widest text-slate-500">
              {stat.title}
            </span>
          </div>

          <h2 className={`mt-6 text-3xl font-bold ${stat.color}`}>
            {stat.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;