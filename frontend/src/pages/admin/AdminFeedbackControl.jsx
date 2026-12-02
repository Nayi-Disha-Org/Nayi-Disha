import React, { useState, useEffect } from 'react';
import { Download, RefreshCw, ShieldAlert, ChevronDown, ChevronUp, Database } from 'lucide-react';

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000/api';

export default function AdminFeedbackControl() {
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
      const res = await fetch(`${API_URL}/feedback`);
      if (res.ok) {
        const data = await res.json();
        setRecordCount(data.length);
      }
    } catch (err) {
      console.error('Error fetching record count:', err);
    }
  };

  const fetchResetLogs = async () => {
    try {
      const res = await fetch(`${API_URL}/feedback/reset-logs`);
      if (res.ok) setResetLogs(await res.json());
    } catch (err) {
      console.error('Error fetching reset logs:', err);
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await fetch(`${API_URL}/feedback/export-csv`);
      if (!response.ok) throw new Error('Export failed');

      const blob = await response.blob();
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
      
      const filename = `Parent_Assessment_Logs_${timestamp}.csv`;

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error downloading CSV:', err);
      alert('Failed to download CSV export file.');
    }
  };

  const handleResetDatabase = async () => {
    if (recordCount === 0) {
      return alert('Database is currently empty. No records to reset.');
    }

    const confirmWipe = window.confirm(
      `⚠️ ADMIN WARNING: You are about to RESET the parent feedback database (${recordCount} records).\n\nA CSV backup file will automatically download before resetting.\n\nDo you wish to proceed?`
    );

    if (!confirmWipe) return;

    try {
      setIsResetting(true);
      await handleExportCSV();

      setTimeout(async () => {
        const res = await fetch(`${API_URL}/feedback/reset`, { method: 'DELETE' });
        if (res.ok) {
          const result = await res.json();
          alert(`✅ Reset Complete!\n\n${result.message}`);
          fetchStats();
          fetchResetLogs();
        } else {
          alert('Error resetting feedback database.');
        }
        setIsResetting(false);
      }, 1500);

    } catch (err) {
      console.error('Reset execution failed:', err);
      setIsResetting(false);
    }
  };

  return (
    <div className="space-y-6 w-full mb-8">
      {/* Main Control Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Database Assessment Reset & Backup</h3>
              <p className="text-xs text-slate-500">
                Total Feedback Records: <span className="font-bold text-slate-700">{recordCount}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExportCSV}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white flex items-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-400" /> Export CSV Backup
            </button>
            <button
              type="button"
              onClick={handleResetDatabase}
              disabled={isResetting}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 transition disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isResetting ? 'animate-spin' : ''}`} /> Reset Database
            </button>
          </div>
        </div>
      </div>

      {/* Audit History Dropdown */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowResetAudit(!showResetAudit)}
          className="w-full p-6 bg-slate-50 hover:bg-slate-100/80 transition flex items-center justify-between text-left border-b border-slate-200/80"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg text-red-600">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Database Reset Audit Logs
              </h2>
              <p className="text-xs text-slate-500">
                {resetLogs.length} reset events recorded
              </p>
            </div>
          </div>
          {showResetAudit ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
        </button>

        {showResetAudit && (
          <div className="p-6 max-h-80 overflow-y-auto space-y-3 divide-y divide-slate-100">
            {resetLogs.length === 0 ? (
              <p className="text-sm text-slate-400 py-6 text-center font-medium">No database reset events on file.</p>
            ) : (
              resetLogs.map((log) => (
                <div key={log.id} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-800">Event #{log.id}</span>: {log.action_type}
                    <span className="block text-slate-400 mt-0.5">{log.date} &bull; Initiated by {log.reset_by}</span>
                  </div>
                  <span className="px-3 py-1 text-xs font-bold rounded-lg bg-red-50 text-red-700 border border-red-200">
                    {log.records_backed_up} Records Archived
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}