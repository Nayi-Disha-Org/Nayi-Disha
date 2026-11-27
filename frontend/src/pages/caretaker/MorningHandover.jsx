import React, { useState, useEffect } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function MorningHandover() {
  const [handovers, setHandovers] = useState([]);

  useEffect(() => {
    // TODO: Fetch morning handover reports from database
  }, []);

  return (
    <PortalLayout
      title="Morning Handover"
      subtitle="Review sleep, diet, and low-demand mode triggers before morning sessions start."
      sectionLabel="Caretaker Workspace"
      accent="caretaker"
      backTo="/?role=caretaker"
      maxWidth="max-w-5xl"
    >
      <div className="bg-[#FFF7E6] border border-[#F5DAA6] rounded-md p-14 text-center">
        <h2 className="text-base font-normal text-[#1b3147]">
          No Handover Reports Available
        </h2>
        <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto leading-relaxed">
          Waiting for parent submissions and morning logs to synchronize from the database.
        </p>
      </div>
    </PortalLayout>
  );
}
