import React, { useState } from "react";
import PortalLayout from "../../components/PortalLayout";

export default function QuickStampCast() {
  const [broadcasts, setBroadcasts] = useState([]);
  const [message, setMessage] = useState("");

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    if (!message) return;
    const newBroadcast = {
      id: Date.now(),
      text: message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setBroadcasts([newBroadcast, ...broadcasts]);
    setMessage("");
  };

  return (
    <PortalLayout
      title="Quick-Stamp Cast"
      subtitle="Send one-tap updates straight to parents in real time."
      sectionLabel="Caretaker Workspace"
      accent="caretaker"
      backTo="/?role=caretaker"
      maxWidth="max-w-5xl"
    >
      <form
        onSubmit={handleSendBroadcast}
        className="pt-panel p-6 md:p-8 mb-10 border-t-4 border-t-[#2E86DE]"
      >
        <h2 className="text-lg font-normal text-[#1b3147] pb-4 mb-5 border-b border-[#ece6dc]">
          Send Quick Update
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g., Finished Physio Session successfully"
            className="pt-input flex-1 focus:border-[#2E86DE]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm rounded-md bg-[#2E86DE] text-white hover:bg-[#226EC7] transition-colors whitespace-nowrap"
          >
            Broadcast Cast
          </button>
        </div>
      </form>

      <div>
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-[#e4ded3]">
          <h2 className="text-lg font-normal text-[#1b3147]">Broadcast History</h2>
          <span className="text-xs text-[#536373]">{broadcasts.length} sent</span>
        </div>

        {broadcasts.length === 0 ? (
          <div className="bg-[#ECF9F6] border border-[#BEE7DE] rounded-md p-12 text-center">
            <h3 className="text-sm font-normal text-[#1b3147]">No Broadcasts Sent Yet</h3>
            <p className="text-xs text-[#536373] mt-1">
              Sent updates will log here and store in the database.
            </p>
          </div>
        ) : (
          <div className="pt-panel divide-y divide-[#ece6dc]">
            {broadcasts.map((b) => (
              <div key={b.id} className="p-4 flex justify-between items-center gap-4">
                <span className="text-sm text-[#1b3147]">{b.text}</span>
                <span className="text-xs text-[#226EC7] bg-[#EDF5FF] px-2.5 py-0.5 rounded-full shrink-0">
                  {b.time}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
