import React, { useState } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function VerificationDesk() {
  const [applications, setApplications] = useState([]);

  return (
    <PortalLayout
      title="Verification Desk"
      subtitle="Review and process UDID benefit applications and medical certificates."
      sectionLabel="Admin Dashboard"
      accent="admin"
      backTo="/?role=admin"
      maxWidth="max-w-6xl"
    >
      <div className="pt-panel overflow-hidden border-t-4 border-t-[#1B998B]">
        <div className="px-6 py-3.5 border-b border-[#e4ded3] bg-[#ECF9F6] text-xs font-medium text-[#148275] grid grid-cols-12 gap-4">
          <div className="col-span-3">Applicant Name</div>
          <div className="col-span-3">Document Type</div>
          <div className="col-span-2 text-center">Submission Date</div>
          <div className="col-span-2 text-center">Status</div>
          <div className="col-span-2 text-center">Action</div>
        </div>
        <div className="divide-y divide-[#ece6dc]">
          {applications.length === 0 ? (
            <div className="p-14 text-center">
              <h2 className="text-base font-normal text-[#1b3147]">
                No Pending Applications
              </h2>
              <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto">
                All medical certificates and UDID applications have been processed. New submissions will appear here.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </PortalLayout>
  );
}
