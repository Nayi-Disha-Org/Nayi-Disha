import React, { useState } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function GlobalKillSwitch() {
  const [systemModules, setSystemModules] = useState([]);

  return (
    <PortalLayout
      title="Global Kill Switch"
      subtitle="Instantly disable vulnerable modules during an active system attack."
      sectionLabel="Admin Dashboard"
      accent="admin"
      backTo="/?role=admin"
      maxWidth="max-w-6xl"
    >
      <div className="pt-panel overflow-hidden border-t-4 border-t-[#E89B1E]">
        <div className="px-6 py-3.5 border-b border-[#e4ded3] bg-[#FFF7E6] text-xs font-medium text-[#C47D0E] grid grid-cols-12 gap-4">
          <div className="col-span-4">System Module</div>
          <div className="col-span-4">Current Status</div>
          <div className="col-span-4 text-right">Emergency Toggle</div>
        </div>
        <div className="divide-y divide-[#ece6dc]">
          {systemModules.length === 0 ? (
            <div className="p-14 text-center">
              <h2 className="text-base font-normal text-[#1b3147]">
                Connecting to Core Servers...
              </h2>
              <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto leading-relaxed">
                Waiting to retrieve live system status. Once connected, you can shut down external modules instantly.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </PortalLayout>
  );
}
