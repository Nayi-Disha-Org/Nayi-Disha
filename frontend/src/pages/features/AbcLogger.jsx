import React, { useState, useEffect, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import PortalLayout from "../../components/PortalLayout";

export default function AbcLogger() {
  const { user } = useContext(AuthContext);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [antecedent, setAntecedent] = useState("");
  const [behavior, setBehavior] = useState("");
  const [consequence, setConsequence] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [dynamicTriggers, setDynamicTriggers] = useState([
    "Transitioned to new task",
    "Loud sudden noise",
    "Denied access to item",
  ]);

  useEffect(() => {
    if (user?.id) {
      fetchLogs();
    } else {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (logs.length > 0) {
      const counts = {};
      logs.forEach((log) => {
        const trigger = log.antecedent.trim();
        if (trigger.length > 2) {
          counts[trigger] = (counts[trigger] || 0) + 1;
        }
      });

      const topTriggers = Object.keys(counts)
        .sort((a, b) => counts[b] - counts[a])
        .slice(0, 3);

      if (topTriggers.length > 0) {
        setDynamicTriggers(topTriggers);
      }
    }
  }, [logs]);

  const fetchLogs = async () => {
    try {
      const response = await API.get(`/health/abc-logs/${user.id}`);
      setLogs(response.data);
    } catch (error) {
      console.error("Failed to fetch logs", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddLog = async (e) => {
    e.preventDefault();
    if (!antecedent || !behavior || !consequence) return;

    try {
      const response = await API.post("/health/abc-logs", {
        parent_id: user.id,
        antecedent,
        behavior,
        consequence,
      });
      setLogs([response.data, ...logs]);
      setAntecedent("");
      setBehavior("");
      setConsequence("");
    } catch (error) {
      console.error("Failed to save log", error);
      alert("Failed to save log. Check your connection.");
    }
  };

  const handleDeleteLog = async (id) => {
    if (!window.confirm("Permanently delete this behavior log?")) return;
    try {
      await API.delete(`/health/abc-logs/${id}`);
      setLogs(logs.filter((log) => log.id !== id));
    } catch (error) {
      console.error("Failed to delete log", error);
    }
  };

  const exportToCSV = () => {
    const headers = ["Date", "Time", "Antecedent", "Behavior", "Consequence"];
    const rows = logs.map((log) => {
      const d = new Date(log.created_at);
      return [
        d.toLocaleDateString(),
        d.toLocaleTimeString(),
        `"${log.antecedent.replace(/"/g, '""')}"`,
        `"${log.behavior.replace(/"/g, '""')}"`,
        `"${log.consequence.replace(/"/g, '""')}"`,
      ].join(",");
    });

    const csvContent =
      "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `ABC_Logs_${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getTimeOfDay = (dateString) => {
    const hour = new Date(dateString).getHours();
    if (hour < 12)
      return {
        label: "Morning",
        color: "bg-[#EDF5FF] text-[#226EC7] border-[#C5DDFB]",
      };
    if (hour < 17)
      return {
        label: "Afternoon",
        color: "bg-[#FFF7E6] text-[#C47D0E] border-[#F5DAA6]",
      };
    return {
      label: "Evening",
      color: "bg-[#F3EFFF] text-[#6948E8] border-[#D6CBFA]",
    };
  };

  const filteredLogs = logs.filter(
    (log) =>
      log.antecedent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.behavior.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.consequence.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PortalLayout
      title="ABC Behavioral Logger"
      subtitle="Track Antecedent, Behavior, and Consequence observations to identify patterns over time."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-5xl"
    >
      <form
        onSubmit={handleAddLog}
        className="pt-panel p-6 md:p-8 mb-10 border-t-4 border-t-[#E86343] space-y-6"
      >
        <div className="pb-4 border-b border-[#ece6dc]">
          <h2 className="text-lg font-normal text-[#1b3147]">
            Log Behavior Entry
          </h2>
        </div>

        <div>
          <span className="text-xs font-medium text-[#148275] mr-3">
            Frequent Triggers:
          </span>
          <div className="inline-flex flex-wrap gap-2 mt-2 sm:mt-0">
            {dynamicTriggers.map((trigger) => (
              <button
                key={trigger}
                type="button"
                onClick={() => setAntecedent(trigger)}
                className="px-3 py-1 bg-[#ECF9F6] border border-[#BEE7DE] text-[#148275] text-xs rounded-full hover:bg-[#DCF4EE] transition-colors"
              >
                {trigger}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div>
            <label className="pt-label">Antecedent (Trigger)</label>
            <input
              type="text"
              required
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
              required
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
              required
              value={consequence}
              onChange={(e) => setConsequence(e.target.value)}
              placeholder="What happened after?"
              className="pt-input focus:border-[#E86343]"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm rounded-md bg-[#E86343] text-white hover:bg-[#D64B2C] transition-colors"
          >
            Save Log Entry
          </button>
        </div>
      </form>

      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-3 border-b border-[#e4ded3]">
          <h2 className="text-lg font-normal text-[#1b3147]">
            Stored Logs ({filteredLogs.length})
          </h2>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pt-input md:w-64 py-2"
            />
            <button
              type="button"
              onClick={exportToCSV}
              className="pt-btn-solid py-2 px-4 text-xs whitespace-nowrap"
            >
              Export CSV
            </button>
          </div>
        </div>

        {loading ? (
          <div className="bg-[#FFF1EC] border border-[#F6CFC2] rounded-md p-12 text-center">
            <p className="text-xs text-[#536373]">Loading past behavior logs...</p>
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="bg-[#FFF1EC] border border-[#F6CFC2] rounded-md p-12 text-center">
            <h3 className="text-sm font-normal text-[#1b3147]">No Logs Found</h3>
            <p className="text-xs text-[#536373] mt-1">
              Try adjusting your search or add a new behavior entry.
            </p>
          </div>
        ) : (
          <div className="pt-panel divide-y divide-[#ece6dc]">
            {filteredLogs.map((log) => {
              const timeTag = getTimeOfDay(log.created_at);
              return (
                <div
                  key={log.id}
                  className="p-5 hover:bg-[#fffaf7] transition-colors flex flex-col md:flex-row justify-between gap-4 items-start md:items-center group"
                >
                  <div className="w-full">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="text-xs text-[#536373]">
                        {new Date(log.created_at).toLocaleString([], {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-xs ${timeTag.color}`}
                      >
                        {timeTag.label}
                      </span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div className="bg-[#faf7f2] p-3 rounded-md border border-[#ece6dc]">
                        <span className="text-xs text-[#718090] block mb-0.5">
                          Antecedent
                        </span>
                        <span className="text-[#1b3147]">{log.antecedent}</span>
                      </div>
                      <div className="bg-[#faf7f2] p-3 rounded-md border border-[#ece6dc]">
                        <span className="text-xs text-[#718090] block mb-0.5">
                          Behavior
                        </span>
                        <span className="text-[#1b3147]">{log.behavior}</span>
                      </div>
                      <div className="bg-[#faf7f2] p-3 rounded-md border border-[#ece6dc]">
                        <span className="text-xs text-[#718090] block mb-0.5">
                          Consequence
                        </span>
                        <span className="text-[#1b3147]">{log.consequence}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteLog(log.id)}
                    className="text-xs text-[#718090] hover:text-[#D64B2C] transition-colors px-2 py-1 self-end md:self-center shrink-0"
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
