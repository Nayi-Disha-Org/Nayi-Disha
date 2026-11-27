import React, { useState, useContext, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import PortalLayout from "../components/PortalLayout";
import { CheckIcon } from "../components/Icons";

export default function AccountSettings() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "parent";

  const { user } = useContext(AuthContext);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    wearableVibe: true,
    dailySummary: false,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.full_name || user.name || "");
      setEmail(user.email || `${role}@nayidisha.org`);
    }
  }, [user, role]);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <PortalLayout
      title="Account Settings"
      subtitle="Manage your profile details and notification preferences."
      sectionLabel="Settings"
      accent={role}
      backTo={`/?role=${role}`}
      maxWidth="max-w-4xl"
    >
      {saved && (
        <div className="mb-6 p-3.5 bg-[#ECF9F6] border border-[#BEE7DE] text-[#148275] text-xs rounded-md flex items-center gap-2">
          <CheckIcon className="w-4 h-4" />
          <span>Settings updated successfully.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        <div className="pt-panel p-6 md:p-8">
          <h2 className="text-lg font-normal text-[#1b3147] pb-4 mb-5 border-b border-[#ece6dc]">
            Profile Information
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="pt-label">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="pt-input"
              />
            </div>
            <div>
              <label className="pt-label">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pt-input"
              />
            </div>
          </div>
        </div>

        <div className="pt-panel p-6 md:p-8">
          <h2 className="text-lg font-normal text-[#1b3147] pb-4 mb-2 border-b border-[#ece6dc]">
            Notification Preferences
          </h2>
          <div className="divide-y divide-[#f0ebe2]">
            <label className="flex items-start gap-3.5 py-4 cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.emailAlerts}
                onChange={(e) =>
                  setNotifications({ ...notifications, emailAlerts: e.target.checked })
                }
                className="mt-1 h-4 w-4 rounded border-[#d6cfc4] text-[#1b998b] focus:ring-0"
              />
              <div>
                <span className="text-sm text-[#1b3147] block">Email Alerts</span>
                <span className="text-xs text-[#536373]">
                  Receive sensor warnings and broadcast updates via email.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3.5 py-4 cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.wearableVibe}
                onChange={(e) =>
                  setNotifications({ ...notifications, wearableVibe: e.target.checked })
                }
                className="mt-1 h-4 w-4 rounded border-[#d6cfc4] text-[#1b998b] focus:ring-0"
              />
              <div>
                <span className="text-sm text-[#1b3147] block">
                  ESP32 Wearable Vibration Alerts
                </span>
                <span className="text-xs text-[#536373]">
                  Sync low-demand mode and barometric shift cues to hardware device.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3.5 py-4 cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.dailySummary}
                onChange={(e) =>
                  setNotifications({ ...notifications, dailySummary: e.target.checked })
                }
                className="mt-1 h-4 w-4 rounded border-[#d6cfc4] text-[#1b998b] focus:ring-0"
              />
              <div>
                <span className="text-sm text-[#1b3147] block">
                  Daily Behavioral Summary
                </span>
                <span className="text-xs text-[#536373]">
                  Receive a daily digest of ABC behavioral logs and morning handovers.
                </span>
              </div>
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm rounded-md bg-[#1B998B] text-white hover:bg-[#148275] transition-colors"
          >
            Save Changes
          </button>
        </div>
      </form>
    </PortalLayout>
  );
}
