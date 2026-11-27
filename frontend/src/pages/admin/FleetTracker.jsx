import React, { useState } from "react";
import PortalLayout from "../../components/PortalLayout";
import { CheckIcon } from "../../components/Icons";

export default function FleetTracker() {
  const [devices, setDevices] = useState([]);

  const getBatteryStyle = (level) => {
    if (level <= 15) return "text-[#D64B2C] border-[#F6CFC2] bg-[#FFF1EC]";
    if (level <= 50) return "text-[#C47D0E] border-[#F5DAA6] bg-[#FFF7E6]";
    return "text-[#148275] border-[#BEE7DE] bg-[#ECF9F6]";
  };

  const getStatusDot = (status) => {
    switch (status) {
      case "Online":
        return "bg-[#1B998B]";
      case "Offline":
        return "bg-[#E86343]";
      case "Charging":
        return "bg-[#2E86DE]";
      default:
        return "bg-[#718090]";
    }
  };

  return (
    <PortalLayout
      title="IoT Fleet Tracker"
      subtitle="Live diagnostics for all deployed ESP32 sensory wearables."
      sectionLabel="Admin Dashboard"
      accent="admin"
      backTo="/?role=admin"
      maxWidth="max-w-6xl"
    >
      <div className="pt-panel overflow-hidden border-t-4 border-t-[#2E86DE]">
        <div className="px-6 py-3.5 border-b border-[#e4ded3] bg-[#EDF5FF] text-xs font-medium text-[#226EC7] grid grid-cols-12 gap-4">
          <div className="col-span-3">Device ID &amp; Status</div>
          <div className="col-span-3">Assigned Child</div>
          <div className="col-span-2 text-center">Battery</div>
          <div className="col-span-2">Last Sync</div>
          <div className="col-span-2 text-center">Diagnostics</div>
        </div>

        <div className="divide-y divide-[#ece6dc]">
          {devices.length === 0 ? (
            <div className="p-14 text-center">
              <h2 className="text-base font-normal text-[#1b3147]">No Devices Detected</h2>
              <p className="text-xs text-[#536373] mt-1">
                Fleet data will populate here once the server connection is established.
              </p>
            </div>
          ) : (
            devices.map((device, index) => (
              <div
                key={index}
                className="px-6 py-4 grid grid-cols-12 gap-4 items-center hover:bg-[#fffdf9] transition-colors"
              >
                <div className="col-span-3 flex items-center gap-3">
                  <span className={`h-2 w-2 rounded-full ${getStatusDot(device.status)}`} />
                  <div>
                    <div className="text-sm text-[#1b3147]">{device.deviceId}</div>
                    <div className="text-xs text-[#536373]">{device.status}</div>
                  </div>
                </div>
                <div className="col-span-3 text-sm text-[#1b3147]">{device.assignedTo}</div>
                <div className="col-span-2 flex justify-center">
                  <span className={`px-2.5 py-0.5 rounded-full border text-xs ${getBatteryStyle(device.battery)}`}>
                    {device.battery}%
                  </span>
                </div>
                <div className="col-span-2 text-xs text-[#536373]">{device.lastSync}</div>
                <div className="col-span-2 flex justify-center">
                  {device.calibration === "Valid" ? (
                    <span className="inline-flex items-center gap-1 text-xs text-[#148275]">
                      <CheckIcon className="w-3.5 h-3.5" />
                      OK
                    </span>
                  ) : (
                    <button className="px-2.5 py-1 rounded-md bg-[#FFF1EC] text-[#D64B2C] border border-[#F6CFC2] text-xs hover:bg-[#E86343] hover:text-white transition-colors">
                      Recalibrate
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </PortalLayout>
  );
}
