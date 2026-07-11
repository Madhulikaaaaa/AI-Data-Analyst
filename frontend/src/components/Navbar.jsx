function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            🤖 AI Data Analyst
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Analyze CSV data using AI-powered SQL and interactive charts
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400"></div>

          <span className="text-sm font-medium text-emerald-300">
            Online
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;