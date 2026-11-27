import React, { useState } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function TriageInbox() {
  const [alerts, setAlerts] = useState([]);

  return (
    <PortalLayout
      title="Clinical Triage Inbox"
      subtitle="Review flagged LLM alerts and IoT sensor warnings."
      sectionLabel="Admin Dashboard"
      accent="admin"
      backTo="/?role=admin"
      maxWidth="max-w-6xl"
    >
      <div className="pt-panel overflow-hidden border-t-4 border-t-[#E86343]">
        <div className="px-6 py-3.5 border-b border-[#e4ded3] bg-[#FFF1EC] text-xs font-medium text-[#D64B2C] grid grid-cols-12 gap-4">
          <div className="col-span-2">Time</div>
          <div className="col-span-2">Child Profile</div>
          <div className="col-span-6">Alert Details</div>
          <div className="col-span-2 text-center">Action</div>
        </div>
        <div className="divide-y divide-[#ece6dc]">
          {alerts.length === 0 ? (
            <div className="p-14 text-center">
              <h2 className="text-base font-normal text-[#1b3147]">No Active Alerts</h2>
              <p className="text-xs text-[#536373] mt-1">
                Waiting for incoming data from sensors and clinical triage.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </PortalLayout>
  );
}
