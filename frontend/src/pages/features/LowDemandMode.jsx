import React, { useState, useEffect } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function LowDemandMode() {
  const [isActive, setIsActive] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: Fetch current mode state from backend database / IoT wearable API on mount
  }, []);

  const handleToggleMode = async () => {
    setLoading(true);
    setTimeout(() => {
      setIsActive(!isActive);
      setLoading(false);
    }, 500);
  };

  return (
    <PortalLayout
      title="Low-Demand Mode"
      subtitle="Strip non-essential tasks and sync connected ESP32 wearables."
      sectionLabel="Parent Workspace"
      accent="teal"
      backTo="/?role=parent"
      maxWidth="max-w-4xl"
    >
      <div
        className={`p-8 rounded-md border transition-colors ${
          isActive
            ? "bg-[#155E54] text-white border-[#155E54]"
            : "bg-[#ECF9F6] text-[#1b3147] border-[#BEE7DE]"
        }`}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span
              className={`inline-flex items-center gap-2 text-xs px-2.5 py-0.5 rounded-full mb-3 ${
                isActive ? "bg-white/15 text-white" : "bg-white text-[#148275]"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isActive ? "bg-[#7CE8D6]" : "bg-[#1B998B]"
                }`}
              />
              {isActive ? "Active" : "Standby"}
            </span>
            <h2 className="text-2xl font-normal tracking-[-0.02em]">
              {isActive ? "Low-Demand Mode Active" : "Low-Demand Mode Standby"}
            </h2>
            <p
              className={`text-sm mt-2 leading-relaxed max-w-xl ${
                isActive ? "text-[#d5f2ec]" : "text-[#536373]"
              }`}
            >
              {isActive
                ? "Non-essential schedule requirements are hidden in logs. ESP32 wearable is set to minimal vibration alerts."
                : "Normal schedule enabled across all connected devices and records."}
            </p>
          </div>

          <button
            onClick={handleToggleMode}
            disabled={loading}
            className={`px-5 py-2.5 text-sm rounded-md border transition-colors whitespace-nowrap ${
              isActive
                ? "bg-white text-[#155E54] border-white hover:bg-[#ECF9F6]"
                : "bg-[#1B998B] text-white border-[#1B998B] hover:bg-[#148275]"
            } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {loading ? "Syncing..." : isActive ? "Deactivate Mode" : "Activate Now"}
          </button>
        </div>
      </div>
    </PortalLayout>
  );
}
