import React, { useState, useEffect } from "react";
import axios from "axios";
import PortalLayout from "../../components/PortalLayout";
import { PrinterIcon } from "../../components/Icons";

export default function ChildPassport() {
  const [passportData, setPassportData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChildPassport = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/child/passport", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setPassportData(response.data);
        setLoading(false);
      } catch (error) {
        console.warn("Backend not connected yet. Loading fallback UI data...");
        setTimeout(() => {
          setPassportData({
            child_name: "Aarav Sharma",
            udid: "2748-XXXX-9812",
            age: 8,
            emergency_contacts: [
              { relation: "Father (Shridhar)", phone: "+91 98450 XXXXX" },
              { relation: "Therapist Clinic", phone: "+91 80 2345 XXXX" },
            ],
            triggers: [
              "Sudden loud noises / sirens",
              "Bright fluorescent flickering lights",
              "Unexpected schedule changes",
            ],
            strategies:
              "Provide noise-canceling headphones immediately. Offer a weighted lap pad and guide him to the designated quiet corner for 5 minutes with low-demand communication.",
          });
          setLoading(false);
        }, 1500);
      }
    };

    fetchChildPassport();
  }, []);

  return (
    <PortalLayout
      title="Dynamic Child Passport"
      subtitle="Emergency summary and sensory profile retrieved from clinical records."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-4xl"
      actions={
        passportData && !loading ? (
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
      {loading || !passportData ? (
        <div className="bg-[#FFF7E6] border border-[#F5DAA6] rounded-md p-14 text-center">
          <h2 className="text-base font-normal text-[#1b3147]">Loading Child Record...</h2>
          <p className="text-xs text-[#536373] mt-1.5 max-w-md mx-auto">
            Retrieving emergency contacts and sensory triggers from the database.
          </p>
        </div>
      ) : (
        <div className="pt-panel overflow-hidden">
          <div className="bg-[#1B3147] text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="inline-block text-xs text-[#FFE0A6] bg-white/10 px-2.5 py-0.5 rounded-full mb-2">
                Child Profile
              </span>
              <h2 className="text-2xl md:text-3xl font-normal tracking-[-0.02em] text-white">
                {passportData.child_name}
              </h2>
              <p className="text-xs text-[#cbd8e6] mt-1.5">
                UDID: {passportData.udid} · Age: {passportData.age}
              </p>
            </div>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#E89B1E] text-white text-xs hover:bg-[#D18711] transition-colors"
            >
              <PrinterIcon className="w-3.5 h-3.5" />
              <span>Download / Print PDF</span>
            </button>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#FFF1EC] border border-[#F6CFC2] rounded-md p-6">
                <h3 className="text-sm font-medium text-[#D64B2C] pb-3 mb-4 border-b border-[#F6CFC2]">
                  Emergency Contacts
                </h3>
                <div className="space-y-3">
                  {passportData.emergency_contacts.map((contact, idx) => (
                    <div key={idx} className="bg-white p-3.5 rounded-md border border-[#F6CFC2]">
                      <p className="text-xs text-[#536373]">{contact.relation}</p>
                      <p className="text-sm text-[#1b3147] mt-0.5">{contact.phone}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFF7E6] border border-[#F5DAA6] rounded-md p-6">
                <h3 className="text-sm font-medium text-[#C47D0E] pb-3 mb-4 border-b border-[#F5DAA6]">
                  Primary Triggers
                </h3>
                <ul className="space-y-2.5">
                  {passportData.triggers.map((trigger, idx) => (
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

            <div className="bg-[#ECF9F6] border border-[#BEE7DE] rounded-md p-6">
              <h3 className="text-sm font-medium text-[#148275] mb-2">
                De-escalation Strategies
              </h3>
              <p className="text-sm text-[#1b3147] leading-relaxed bg-white p-4 rounded-md border border-[#BEE7DE]">
                {passportData.strategies}
              </p>
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
