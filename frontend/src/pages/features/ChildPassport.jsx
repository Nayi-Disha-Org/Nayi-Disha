import React, { useState, useEffect, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import PortalLayout from "../../components/PortalLayout";
import { PrinterIcon } from "../../components/Icons";

export default function ChildPassport() {
  const { user } = useContext(AuthContext);
  const [passportData, setPassportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    child_name: "",
    udid: "",
    age: "",
    blood_group: "",
    contact1_relation: "",
    contact1_phone: "",
    contact2_relation: "",
    contact2_phone: "",
    allergies: "",
    communication_style: "",
    triggers: "",
    strategies: "",
    comfort_items: "",
  });

  useEffect(() => {
    if (user?.id) {
      fetchPassport();
    } else {
      setLoading(false);
      setIsEditing(true);
    }
  }, [user]);

  const fetchPassport = async () => {
    try {
      const response = await API.get(`/health/passport/${user.id}`);
      setPassportData(response.data);
      setIsEditing(false);
    } catch (error) {
      if (error.response?.status === 404) setIsEditing(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      parent_id: user.id,
      child_name: formData.child_name,
      udid: formData.udid,
      age: parseInt(formData.age) || null,
      blood_group: formData.blood_group,
      allergies: formData.allergies,
      communication_style: formData.communication_style,
      comfort_items: formData.comfort_items,
      emergency_contacts: [
        { relation: formData.contact1_relation, phone: formData.contact1_phone },
        { relation: formData.contact2_relation, phone: formData.contact2_phone },
      ].filter((c) => c.relation && c.phone),
      triggers: formData.triggers
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t),
      strategies: formData.strategies,
    };

    try {
      const response = await API.post("/health/passport", payload);
      setPassportData(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save passport", error);
      alert("Error saving data.");
    } finally {
      setLoading(false);
    }
  };

  const enableEditMode = () => {
    if (passportData) {
      setFormData({
        child_name: passportData.child_name || "",
        udid: passportData.udid || "",
        age: passportData.age || "",
        blood_group: passportData.blood_group || "",
        allergies: passportData.allergies || "",
        communication_style: passportData.communication_style || "",
        comfort_items: passportData.comfort_items || "",
        contact1_relation: passportData.emergency_contacts?.[0]?.relation || "",
        contact1_phone: passportData.emergency_contacts?.[0]?.phone || "",
        contact2_relation: passportData.emergency_contacts?.[1]?.relation || "",
        contact2_phone: passportData.emergency_contacts?.[1]?.phone || "",
        triggers: passportData.triggers?.join(", ") || "",
        strategies: passportData.strategies || "",
      });
    }
    setIsEditing(true);
  };

  return (
    <PortalLayout
      title="Dynamic Child Passport"
      subtitle="Comprehensive emergency and sensory profile."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-4xl"
      actions={
        passportData && !isEditing && !loading ? (
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-xs bg-[#E89B1E] text-white rounded-md px-3.5 py-1.5 hover:bg-[#D18711] transition-colors"
          >
            <PrinterIcon className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </button>
        ) : null
      }
    >
      {loading ? (
        <div className="bg-[#FFF7E6] border border-[#F5DAA6] rounded-md p-14 text-center">
          <h2 className="text-base font-normal text-[#1b3147]">
            Loading Secure Passport...
          </h2>
          <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto">
            Retrieving emergency contacts and sensory triggers from the database.
          </p>
        </div>
      ) : isEditing || !passportData ? (
        <form
          onSubmit={handleSave}
          className="pt-panel p-6 md:p-8 space-y-6 border-t-4 border-t-[#E89B1E]"
        >
          <h2 className="text-lg font-normal text-[#1b3147] pb-4 border-b border-[#ece6dc]">
            {passportData ? "Update Passport" : "Create Passport"}
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="pt-label">Child Name</label>
              <input
                required
                type="text"
                value={formData.child_name}
                onChange={(e) =>
                  setFormData({ ...formData, child_name: e.target.value })
                }
                className="pt-input"
              />
            </div>
            <div>
              <label className="pt-label">Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="pt-input"
              />
            </div>
            <div>
              <label className="pt-label">Blood Group</label>
              <input
                type="text"
                placeholder="e.g. O+"
                value={formData.blood_group}
                onChange={(e) =>
                  setFormData({ ...formData, blood_group: e.target.value })
                }
                className="pt-input"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="pt-label">UDID</label>
              <input
                type="text"
                value={formData.udid}
                onChange={(e) => setFormData({ ...formData, udid: e.target.value })}
                className="pt-input"
              />
            </div>
            <div>
              <label className="pt-label">Communication Style</label>
              <input
                type="text"
                placeholder="e.g., Non-verbal, Uses AAC"
                value={formData.communication_style}
                onChange={(e) =>
                  setFormData({ ...formData, communication_style: e.target.value })
                }
                className="pt-input"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 bg-[#FFF1EC] p-5 rounded-md border border-[#F6CFC2]">
            <div className="space-y-2">
              <label className="pt-label text-[#D64B2C]">
                Primary Contact (Relation &amp; Phone)
              </label>
              <input
                type="text"
                placeholder="e.g. Father"
                value={formData.contact1_relation}
                onChange={(e) =>
                  setFormData({ ...formData, contact1_relation: e.target.value })
                }
                className="pt-input"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={formData.contact1_phone}
                onChange={(e) =>
                  setFormData({ ...formData, contact1_phone: e.target.value })
                }
                className="pt-input"
              />
            </div>
            <div className="space-y-2">
              <label className="pt-label text-[#D64B2C]">
                Secondary Contact (Relation &amp; Phone)
              </label>
              <input
                type="text"
                placeholder="e.g. Therapist"
                value={formData.contact2_relation}
                onChange={(e) =>
                  setFormData({ ...formData, contact2_relation: e.target.value })
                }
                className="pt-input"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={formData.contact2_phone}
                onChange={(e) =>
                  setFormData({ ...formData, contact2_phone: e.target.value })
                }
                className="pt-input"
              />
            </div>
          </div>

          <div>
            <label className="pt-label text-[#D64B2C]">
              Allergies &amp; Dietary Restrictions
            </label>
            <input
              type="text"
              placeholder="e.g. Peanut allergy, Gluten-free"
              value={formData.allergies}
              onChange={(e) =>
                setFormData({ ...formData, allergies: e.target.value })
              }
              className="pt-input"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="pt-label">
                Sensory Triggers (Comma separated)
              </label>
              <textarea
                rows="2"
                value={formData.triggers}
                onChange={(e) =>
                  setFormData({ ...formData, triggers: e.target.value })
                }
                className="pt-input"
              />
            </div>
            <div>
              <label className="pt-label">Comfort Items / Safe Topics</label>
              <textarea
                rows="2"
                placeholder="e.g., Blue dinosaur toy, favorite song"
                value={formData.comfort_items}
                onChange={(e) =>
                  setFormData({ ...formData, comfort_items: e.target.value })
                }
                className="pt-input"
              />
            </div>
          </div>

          <div>
            <label className="pt-label">De-escalation Strategies</label>
            <textarea
              rows="3"
              value={formData.strategies}
              onChange={(e) =>
                setFormData({ ...formData, strategies: e.target.value })
              }
              className="pt-input"
            />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="pt-btn-solid">
              Save Passport
            </button>
            {passportData && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="pt-btn"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      ) : (
        <div className="pt-panel overflow-hidden print:border-none">
          <div className="bg-[#1B3147] text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="inline-block text-xs text-[#FFE0A6] bg-white/10 px-2.5 py-0.5 rounded-full">
                  Child Profile
                </span>
                {passportData.blood_group && (
                  <span className="bg-[#E86343] text-white px-2.5 py-0.5 rounded-full text-xs">
                    Blood Group: {passportData.blood_group}
                  </span>
                )}
              </div>
              <h2 className="text-2xl md:text-3xl font-normal tracking-[-0.02em] text-white">
                {passportData.child_name}
              </h2>
              <p className="text-xs text-[#cbd8e6] mt-1.5">
                UDID: {passportData.udid || "N/A"} · Age: {passportData.age || "N/A"}
                {passportData.updated_at &&
                  ` · Updated: ${new Date(passportData.updated_at).toLocaleDateString()}`}
              </p>
            </div>

            <div className="flex items-center gap-2.5 print:hidden">
              <button
                onClick={enableEditMode}
                className="px-4 py-2 rounded-md bg-white/15 text-white text-xs hover:bg-white/25 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#E89B1E] text-white text-xs hover:bg-[#D18711] transition-colors"
              >
                <PrinterIcon className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#FFF1EC] border border-[#F6CFC2] rounded-md p-5">
                <h3 className="text-xs font-medium text-[#D64B2C] mb-1.5">
                  Medical &amp; Allergies
                </h3>
                <p className="text-sm text-[#1b3147]">
                  {passportData.allergies || "No known allergies documented."}
                </p>
              </div>
              <div className="bg-[#EDF5FF] border border-[#C5DDFB] rounded-md p-5">
                <h3 className="text-xs font-medium text-[#226EC7] mb-1.5">
                  Communication Style
                </h3>
                <p className="text-sm text-[#1b3147]">
                  {passportData.communication_style || "Standard verbal."}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#FFF1EC] border border-[#F6CFC2] rounded-md p-6">
                <h3 className="text-sm font-medium text-[#D64B2C] pb-3 mb-4 border-b border-[#F6CFC2]">
                  Emergency Contacts
                </h3>
                <div className="space-y-3">
                  {passportData.emergency_contacts?.map((contact, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3.5 rounded-md border border-[#F6CFC2]"
                    >
                      <p className="text-xs text-[#536373]">{contact.relation}</p>
                      <p className="text-sm text-[#1b3147] mt-0.5">{contact.phone}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFF7E6] border border-[#F5DAA6] rounded-md p-6">
                <h3 className="text-sm font-medium text-[#C47D0E] pb-3 mb-4 border-b border-[#F5DAA6]">
                  Sensory Triggers
                </h3>
                <ul className="space-y-2.5">
                  {passportData.triggers?.map((trigger, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#1b3147] bg-white p-3 rounded-md border border-[#F5DAA6]"
                    >
                      {trigger}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#FFF7E6] border border-[#F5DAA6] rounded-md p-6">
                <h3 className="text-sm font-medium text-[#C47D0E] mb-2">
                  De-escalation Strategies
                </h3>
                <p className="text-sm text-[#1b3147] leading-relaxed bg-white p-4 rounded-md border border-[#F5DAA6]">
                  {passportData.strategies || "No strategies documented."}
                </p>
              </div>
              <div className="bg-[#ECF9F6] border border-[#BEE7DE] rounded-md p-6">
                <h3 className="text-sm font-medium text-[#148275] mb-2">
                  Comfort Items &amp; Safe Words
                </h3>
                <p className="text-sm text-[#1b3147] leading-relaxed bg-white p-4 rounded-md border border-[#BEE7DE]">
                  {passportData.comfort_items || "No comfort items documented."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
