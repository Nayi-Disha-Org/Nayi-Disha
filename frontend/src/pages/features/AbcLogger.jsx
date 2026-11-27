import React, { useState, useEffect } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function AbcLogger() {
  const [logs, setLogs] = useState([]);
  const [antecedent, setAntecedent] = useState("");
  const [behavior, setBehavior] = useState("");
  const [consequence, setConsequence] = useState("");

  useEffect(() => {
    // TODO: Fetch existing logs from backend database endpoint
  }, []);

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!antecedent || !behavior || !consequence) return;
    const newLog = {
      id: Date.now(),
      antecedent,
      behavior,
      consequence,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setLogs([newLog, ...logs]);
    setAntecedent("");
    setBehavior("");
    setConsequence("");
  };

  return (
    <PortalLayout
      title="ABC Behavioral Logger"
      subtitle="Track Antecedent, Behavior, and Consequence observations to identify patterns over time."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-5xl"
    >
      <form onSubmit={handleAddLog} className="pt-panel p-6 md:p-8 mb-10 border-t-4 border-t-[#E86343]">
        <h2 className="text-lg font-normal text-[#1b3147] pb-4 mb-6 border-b border-[#ece6dc]">
          Log Behavior Entry
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          <div>
            <label className="pt-label">Antecedent (Trigger)</label>
            <input
              type="text"
              value={antecedent}
              onChange={(e) => setAntecedent(e.target.value)}
              placeholder="What happened right before?"
              className="pt-input focus:border-[#E86343]"
            />
          </div>
          <div>
            <label className="pt-label">Behavior (Action)</label>
            <input
              type="text"
              value={behavior}
              onChange={(e) => setBehavior(e.target.value)}
              placeholder="How did the child react?"
              className="pt-input focus:border-[#E86343]"
            />
          </div>
          <div>
            <label className="pt-label">Consequence (Result)</label>
            <input
              type="text"
              value={consequence}
              onChange={(e) => setConsequence(e.target.value)}
              placeholder="What happened after?"
              className="pt-input focus:border-[#E86343]"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm rounded-md bg-[#E86343] text-white hover:bg-[#D64B2C] transition-colors"
          >
            Save Entry
          </button>
        </div>
      </form>

      <div>
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-[#e4ded3]">
          <h2 className="text-lg font-normal text-[#1b3147]">Stored Logs</h2>
          <span className="text-xs text-[#536373]">{logs.length} entries</span>
        </div>

        {logs.length === 0 ? (
          <div className="bg-[#FFF1EC] border border-[#F6CFC2] rounded-md p-12 text-center">
            <h3 className="text-sm font-normal text-[#1b3147]">No Behavior Logs Found</h3>
            <p className="text-xs text-[#536373] mt-1">
              Submitted behavior logs will appear here once recorded.
            </p>
          </div>
        ) : (
          <div className="pt-panel divide-y divide-[#ece6dc]">
            {logs.map((log) => (
              <div key={log.id} className="p-5 hover:bg-[#fffaf7] transition-colors">
                <div className="inline-block text-xs text-[#D64B2C] bg-[#FFF1EC] px-2.5 py-0.5 rounded-full mb-3">
                  {log.time}
                </div>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-xs text-[#718090] block mb-0.5">Antecedent</span>
                    <span className="text-[#1b3147]">{log.antecedent}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#718090] block mb-0.5">Behavior</span>
                    <span className="text-[#1b3147]">{log.behavior}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#718090] block mb-0.5">Consequence</span>
                    <span className="text-[#1b3147]">{log.consequence}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
