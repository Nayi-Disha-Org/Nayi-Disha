import React, { useState } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function NgoOnboarding() {
  const [ngos, setNgos] = useState([]);

  return (
    <PortalLayout
      title="NGO & Center Onboarding"
      subtitle="Generate master credentials and initialize isolated database environments."
      sectionLabel="Admin Dashboard"
      accent="admin"
      backTo="/?role=admin"
      maxWidth="max-w-6xl"
    >
      <div className="pt-panel overflow-hidden border-t-4 border-t-[#7A5AF8]">
        <div className="px-6 py-3.5 border-b border-[#e4ded3] bg-[#F3EFFF] text-xs font-medium text-[#6948E8] grid grid-cols-12 gap-4">
          <div className="col-span-4">Organization Name</div>
          <div className="col-span-3">Master Email</div>
          <div className="col-span-2 text-center">Database Status</div>
          <div className="col-span-3 text-center">Configuration</div>
        </div>
        <div className="divide-y divide-[#ece6dc]">
          {ngos.length === 0 ? (
            <div className="p-14 text-center">
              <h2 className="text-base font-normal text-[#1b3147]">No Active Centers</h2>
              <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto leading-relaxed">
                There are currently no external NGOs registered on the platform. Onboard a center to provision credentials.
              </p>
              <button className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#7A5AF8] text-white text-xs hover:bg-[#6948E8] transition-colors">
                + Register New NGO
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </PortalLayout>
  );
}
