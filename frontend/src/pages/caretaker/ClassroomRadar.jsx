import React, { useState, useEffect } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function ClassroomRadar() {
  const [sensorStreams, setSensorStreams] = useState([]);

  useEffect(() => {
    // TODO: Connect to live WebSocket or database telemetry stream
  }, []);

  return (
    <PortalLayout
      title="Classroom Radar"
      subtitle="Real-time heart rate and oxygen monitoring during classroom activities."
      sectionLabel="Caretaker Workspace"
      accent="caretaker"
      backTo="/?role=caretaker"
      maxWidth="max-w-5xl"
    >
      <div className="bg-[#EDF5FF] border border-[#C5DDFB] rounded-md p-14 text-center">
        <h2 className="text-base font-normal text-[#1b3147]">
          No Active Wearables Connected
        </h2>
        <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto leading-relaxed">
          Live telemetry streams will appear here once ESP32 classroom devices establish connection.
        </p>
      </div>
    </PortalLayout>
  );
}
