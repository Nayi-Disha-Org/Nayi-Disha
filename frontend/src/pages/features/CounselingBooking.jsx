import React, { useState, useContext, useEffect } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import PortalLayout from "../../components/PortalLayout";

export default function CounselingBooking() {
  const { user } = useContext(AuthContext);
  const [experts, setExperts] = useState([]);

  const [formData, setFormData] = useState({
    parent_id: "",
    parent_name: "",
    child_name: "",
    preferred_datetime: "",
    reason: "",
    category: "",
    expert_id: "",
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        parent_id: user.id,
        parent_name: user.full_name || user.name || "",
      }));
    }
    const fetchExperts = async () => {
      try {
        const res = await API.get("/health/experts");
        setExperts(res.data);
      } catch (error) {
        console.error("Failed to load experts", error);
      }
    };
    fetchExperts();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting to secure server...");
    try {
      await API.post("/health/counseling/book", formData);
      setStatus("Confirmed: Your request is synced with the Sama Foundation.");
      setFormData({
        ...formData,
        child_name: "",
        preferred_datetime: "",
        reason: "",
        category: "",
        expert_id: "",
      });
    } catch (error) {
      setStatus("Error submitting request. Please check server connection.");
    }
  };

  return (
    <PortalLayout
      title="Counseling Desk"
      subtitle="Book a 1-on-1 session with a Sama Foundation mentor for specialized guidance."
      sectionLabel="Parent Workspace"
      accent="teal"
      backTo="/?role=parent"
      maxWidth="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="pt-panel p-6 md:p-8 space-y-5 border-t-4 border-t-[#1B998B]">
        {status && (
          <div className="p-3.5 text-xs rounded-md bg-[#ECF9F6] border border-[#BEE7DE] text-[#148275]">
            {status}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="pt-label">Your Name</label>
            <input
              type="text"
              required
              value={formData.parent_name}
              onChange={(e) => setFormData({ ...formData, parent_name: e.target.value })}
              className="pt-input"
            />
          </div>
          <div>
            <label className="pt-label">Child's Name</label>
            <input
              type="text"
              required
              value={formData.child_name}
              onChange={(e) => setFormData({ ...formData, child_name: e.target.value })}
              className="pt-input"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="pt-label">Session Category</label>
            <select
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="pt-input"
            >
              <option value="">Select a reason...</option>
              <option value="Behavioral Concern">Behavioral Concern</option>
              <option value="IEP / Academic Review">IEP / Academic Review</option>
              <option value="Speech / Therapy">Speech / Therapy</option>
              <option value="General Guidance">General Guidance</option>
            </select>
          </div>
          <div>
            <label className="pt-label">Select Expert</label>
            <select
              required
              value={formData.expert_id}
              onChange={(e) => setFormData({ ...formData, expert_id: e.target.value })}
              className="pt-input"
            >
              <option value="">Choose an expert...</option>
              {experts.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.full_name} ({e.specialty})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="pt-label">Preferred Date &amp; Time</label>
          <input
            type="datetime-local"
            required
            value={formData.preferred_datetime}
            onChange={(e) => setFormData({ ...formData, preferred_datetime: e.target.value })}
            className="pt-input"
          />
        </div>

        <div>
          <label className="pt-label">Reason for Session</label>
          <textarea
            required
            rows="3"
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            className="pt-input"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-md bg-[#1B998B] text-white text-sm hover:bg-[#148275] transition-colors"
        >
          Check Availability &amp; Submit
        </button>
      </form>
    </PortalLayout>
  );
}
