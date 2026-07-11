import { useState } from "react";

import Navbar from "../components/Navbar";
import Upload from "../components/Upload";
import Chat from "../components/Chat";
import StatsCards from "../components/StatsCards";
import ChartCard from "../components/ChartCard";
import ResultsTable from "../components/ResultsTable";
import SQLCard from "../components/SQLCard";

function Dashboard() {
  const [answer, setAnswer] = useState(null);
  const [uploadInfo, setUploadInfo] = useState(null);

  return (
    <div className="min-h-screen bg-[#0B1120] text-white">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>
      </div>

      <Navbar />

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-10">

        {/* Dashboard Stats */}
        <StatsCards
          uploadInfo={uploadInfo}
          answer={answer}
        />

        {/* Upload + Chat */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Upload Card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">
            <h2 className="mb-6 text-xl font-semibold">
              📂 Upload Dataset
            </h2>

            <Upload setUploadInfo={setUploadInfo} />
          </div>

          {/* AI Card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">
            <h2 className="mb-6 text-xl font-semibold">
              🤖 Ask AI
            </h2>

            <Chat setAnswer={setAnswer} />
          </div>

        </div>

        {/* Dashboard Output */}
        {answer && (
          <>
            <ChartCard data={answer.rows} />

            <ResultsTable rows={answer.rows} />

            <SQLCard sql={answer.generated_sql} />
          </>
        )}

      </main>
    </div>
  );
}

export default Dashboard;