import React, { useState } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function UserOverride() {
  const [flaggedUsers, setFlaggedUsers] = useState([]);

  return (
    <PortalLayout
      title="User Override Center"
      subtitle="Force password resets, freeze compromised accounts, and ban malicious users."
      sectionLabel="Admin Dashboard"
      accent="admin"
      backTo="/?role=admin"
      maxWidth="max-w-6xl"
    >
      <div className="pt-panel overflow-hidden border-t-4 border-t-[#C03B78]">
        <div className="px-6 py-3.5 border-b border-[#e4ded3] bg-[#FDF0F6] text-xs font-medium text-[#C03B78] grid grid-cols-12 gap-4">
          <div className="col-span-3">User Profile</div>
          <div className="col-span-3">Role</div>
          <div className="col-span-4">Flag Reason</div>
          <div className="col-span-2 text-center">Override Action</div>
        </div>
        <div className="divide-y divide-[#ece6dc]">
          {flaggedUsers.length === 0 ? (
            <div className="p-14 text-center">
              <h2 className="text-base font-normal text-[#1b3147]">System Secure</h2>
              <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto">
                No compromised accounts or malicious activities detected across the platform.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </PortalLayout>
  );
}
