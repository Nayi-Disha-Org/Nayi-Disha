import React, { useState, useEffect } from "react";
import API from "../../services/api";
import PortalLayout from "../../components/PortalLayout";

export default function CaseloadCalendar() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = async () => {
    try {
      const response = await API.get("/health/counseling");
      setSessions(response.data);
    } catch (error) {
      console.error("Failed to fetch sessions", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleUpdate = async (id, currentNotes, newStatus) => {
    try {
      await API.put(`/health/counseling/${id}`, {
        status: newStatus,
        mentor_notes: currentNotes,
      });
      fetchSessions();
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Approved") return "bg-[#ECF9F6] text-[#148275] border-[#BEE7DE]";
    if (status === "Completed") return "bg-[#EDF5FF] text-[#226EC7] border-[#C5DDFB]";
    if (status === "Rejected") return "bg-[#FFF1EC] text-[#D64B2C] border-[#F6CFC2]";
    return "bg-[#FFF7E6] text-[#C47D0E] border-[#F5DAA6]";
  };

  return (
    <PortalLayout
      title="Clinical Caseload Calendar"
      subtitle="Review and manage incoming parent counseling requests and log clinical notes."
      sectionLabel="Caretaker Workspace"
      accent="caretaker"
      backTo="/?role=caretaker"
      maxWidth="max-w-6xl"
    >
      {loading ? (
        <div className="bg-[#F3EFFF] border border-[#D6CBFA] rounded-md p-14 text-center">
          <p className="text-sm text-[#536373]">Syncing clinical records...</p>
        </div>
      ) : sessions.length === 0 ? (
        <div className="bg-[#F3EFFF] border border-[#D6CBFA] rounded-md p-14 text-center">
          <h2 className="text-base font-normal text-[#1b3147]">No Pending Requests</h2>
          <p className="text-xs text-[#536373] mt-1">
            Parent counseling bookings will appear here.
          </p>
        </div>
      ) : (
        <div className="pt-panel divide-y divide-[#ece6dc]">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="p-6 grid md:grid-cols-12 gap-6 items-start hover:bg-[#fffdf9] transition-colors"
            >
              <div className="md:col-span-3">
                <div className="text-base text-[#1b3147]">{session.parent_name}</div>
                <div className="text-xs text-[#536373] mt-0.5 mb-3">
                  Child: {session.child_name}
                </div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F3EFFF] text-[#6948E8] border border-[#D6CBFA] text-xs">
                  {session.category}
                </span>
              </div>

              <div className="md:col-span-3">
                <div className="text-xs text-[#718090] mb-1">Requested Time &amp; Expert</div>
                <div className="text-sm text-[#1b3147] mb-1">
                  {new Date(session.requested_date).toLocaleString([], {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </div>
                <div className="text-xs text-[#536373]">
                  Assigned to: {session.therapist_name}
                </div>
              </div>

              <div className="md:col-span-4">
                <label className="pt-label">Private Mentor Notes</label>
                <textarea
                  defaultValue={session.mentor_notes || ""}
                  onBlur={(e) => handleUpdate(session.id, e.target.value, session.status)}
                  placeholder="Type clinical notes here (saves automatically on blur)..."
                  className="pt-input bg-[#faf7f2]"
                  rows="3"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-2">
                <div
                  className={`text-center py-1.5 px-2 rounded-md border text-xs ${getStatusStyle(
                    session.status
                  )}`}
                >
                  {session.status}
                </div>

                {session.status === "Pending" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdate(session.id, session.mentor_notes, "Approved")}
                      className="flex-1 py-1.5 rounded-md bg-[#1B998B] text-white text-xs hover:bg-[#148275] transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleUpdate(session.id, session.mentor_notes, "Rejected")}
                      className="flex-1 py-1.5 rounded-md bg-[#E86343] text-white text-xs hover:bg-[#D64B2C] transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                )}

                {session.status === "Approved" && (
                  <button
                    onClick={() => handleUpdate(session.id, session.mentor_notes, "Completed")}
                    className="w-full py-1.5 rounded-md bg-[#2E86DE] text-white text-xs hover:bg-[#226EC7] transition-colors"
                  >
                    Mark as Completed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </PortalLayout>
  );
}
