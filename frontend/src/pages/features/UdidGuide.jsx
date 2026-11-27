import React, { useState, useEffect } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function UdidGuide() {
  const [udidStatus, setUdidStatus] = useState(null);

  useEffect(() => {
    // TODO: Fetch UDID benefit status from database
  }, []);

  return (
    <PortalLayout
      title="UDID & Government Benefits Guide"
      subtitle="Track Unique Disability ID status and eligible government support schemes."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-4xl"
    >
      {!udidStatus ? (
        <div className="bg-[#FDF0F6] border border-[#F3C8DC] rounded-md p-14 text-center">
          <h2 className="text-base font-normal text-[#1b3147]">
            Loading UDID Verification Records...
          </h2>
          <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto leading-relaxed">
            Retrieving disability credential mapping from the secure database server.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* UDID verified records render here */}
        </div>
      )}
    </PortalLayout>
  );
}
