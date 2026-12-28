import React, { useState, useEffect, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import PortalLayout from "../../components/PortalLayout";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  DatabaseIcon,
  DownloadIcon,
  RefreshIcon,
  ShieldIcon,
} from "../../components/Icons";

export default function AdminFeedbackControl() {
  const { user } = useContext(AuthContext);
  const [resetLogs, setResetLogs] = useState([]);
  const [recordCount, setRecordCount] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const [showResetAudit, setShowResetAudit] = useState(false);

  useEffect(() => {
    fetchStats();
    fetchResetLogs();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/feedback");
      setRecordCount(Array.isArray(res.data) ? res.data.length : 0);
    } catch (err) {
      console.error("Error fetching record count:", err);
    }
  };

  const fetchResetLogs = async () => {
    try {
      const res = await API.get("/feedback/reset-logs");
      setResetLogs(res.data || []);
    } catch (err) {
      console.error("Error fetching reset logs:", err);
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await API.get("/feedback/export-csv", {
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "text/csv;charset=utf-8;" });
      const now = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
        now.getDate()
      )}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;

      const filename = `Parent_Assessment_Logs_${timestamp}.csv`;

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error downloading CSV:", err);
      alert("Failed to download CSV export file.");
    }
  };

  const handleResetDatabase = async () => {
    if (recordCount === 0) {
      return alert("Database is currently empty. No records to reset.");
    }

    const confirmWipe = window.confirm(
      `ADMIN WARNING: You are about to RESET the parent feedback database (${recordCount} records).\n\nA CSV backup file will automatically download before resetting.\n\nDo you wish to proceed?`
    );

    if (!confirmWipe) return;

    try {
      setIsResetting(true);
      await handleExportCSV();

      setTimeout(async () => {
        try {
          const operator =
            user?.full_name || user?.email || "Admin Portal";
          const res = await API.delete("/feedback/reset", {
            data: { reset_by: operator },
          });
          alert(`Reset Complete!\n\n${res.data.message}`);
          fetchStats();
          fetchResetLogs();
        } catch (err) {
          console.error("Error resetting feedback database:", err);
          alert("Error resetting feedback database.");
        } finally {
          setIsResetting(false);
        }
      }, 1500);
    } catch (err) {
      console.error("Reset execution failed:", err);
      setIsResetting(false);
    }
  };

  return (
    <PortalLayout
      title="Feedback & CSV Backup"
      subtitle="Export timestamped CSV archives of parent assessment feedback and review database reset audit logs."
      sectionLabel="Admin Dashboard"
      accent="admin"
      backTo="/?role=admin"
      maxWidth="max-w-5xl"
    >
      <div className="space-y-6">
        {/* Main Control Card */}
        <div className="pt-panel p-6 md:p-8 border-t-4 border-t-[#7A5AF8]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#F3EFFF] text-[#6948E8] border border-[#D6CBFA] rounded-md">
                <DatabaseIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-normal text-[#1b3147]">
                  Database Assessment Reset &amp; Backup
                </h2>
                <p className="text-xs text-[#536373] mt-1">
                  Active Feedback Records:{" "}
                  <span className="font-medium text-[#1b3147]">
                    {recordCount}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExportCSV}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs bg-[#1B998B] hover:bg-[#148275] text-white transition-colors"
              >
                <DownloadIcon className="w-4 h-4" />
                <span>Export CSV Backup</span>
              </button>
              <button
                type="button"
                onClick={handleResetDatabase}
                disabled={isResetting}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs bg-[#E86343] hover:bg-[#D64B2C] text-white transition-colors disabled:opacity-50"
              >
                <RefreshIcon
                  className={`w-4 h-4 ${isResetting ? "animate-spin" : ""}`}
                />
                <span>{isResetting ? "Resetting..." : "Reset Database"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Audit History Dropdown */}
        <div className="pt-panel overflow-hidden">
          <button
            type="button"
            onClick={() => setShowResetAudit(!showResetAudit)}
            className="w-full px-6 py-5 bg-[#FFF1EC] hover:bg-[#FFE7DF] transition-colors flex items-center justify-between text-left border-b border-[#F6CFC2]"
          >
            <div className="flex items-center gap-3">
              <ShieldIcon className="w-5 h-5 text-[#D64B2C]" />
              <div>
                <h2 className="text-base font-normal text-[#1b3147]">
                  Database Reset Audit Logs
                </h2>
                <p className="text-xs text-[#536373]">
                  {resetLogs.length} reset events recorded
                </p>
              </div>
            </div>
            {showResetAudit ? (
              <ChevronUpIcon className="w-4 h-4 text-[#536373]" />
            ) : (
              <ChevronDownIcon className="w-4 h-4 text-[#536373]" />
            )}
          </button>

          {showResetAudit && (
            <div className="p-6 max-h-80 overflow-y-auto divide-y divide-[#ece6dc]">
              {resetLogs.length === 0 ? (
                <p className="text-xs text-[#536373] py-6 text-center">
                  No database reset events on file.
                </p>
              ) : (
                resetLogs.map((log) => (
                  <div
                    key={log.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-xs"
                  >
                    <div>
                      <span className="font-medium text-[#1b3147]">
                        Event #{log.id}
                      </span>
                      <span className="text-[#536373]">: {log.action_type}</span>
                      <span className="block text-[#718090] mt-0.5">
                        {log.date} · Initiated by {log.reset_by}
                      </span>
                    </div>
                    <span className="px-3 py-1 text-xs rounded-full bg-[#FFF1EC] text-[#D64B2C] border border-[#F6CFC2] shrink-0">
                      {log.records_backed_up} Records Archived
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </PortalLayout>
  );
}
