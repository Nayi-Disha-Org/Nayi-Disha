import React, { useState, useEffect, useContext, useRef } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import PortalLayout from "../../components/PortalLayout";
import { MicIcon } from "../../components/Icons";

export default function VoiceWidget() {
  const { user } = useContext(AuthContext);
  const [logs, setLogs] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState("All");
  const [manualText, setManualText] = useState("");
  const recognitionRef = useRef(null);

  const categories = [
    "All",
    "Behavior Alert",
    "Sensory Trigger",
    "Diet & Meal",
    "Sleep Cycle",
    "Daily Routine",
  ];

  useEffect(() => {
    if (user?.id) fetchVoiceLogs();
  }, [user]);

  const fetchVoiceLogs = async () => {
    try {
      const res = await API.get(`/health/voice-logs/${user.id}`);
      setLogs(res.data);
    } catch (err) {
      console.error("Failed to load voice logs:", err);
    }
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition)
      return alert("Speech recognition isn't supported in this browser.");

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      setIsRecording(true);
      setTranscript("");
    };
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      saveLog(text);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const categorizeNote = (text) => {
    const lower = text.toLowerCase();
    if (lower.match(/meltdown|scream|cry|hit/)) return "Behavior Alert";
    if (lower.match(/noise|light|sound|loud/)) return "Sensory Trigger";
    if (lower.match(/eat|lunch|dinner|food/)) return "Diet & Meal";
    if (lower.match(/sleep|nap|wake|tired/)) return "Sleep Cycle";
    return "Daily Routine";
  };

  const saveLog = async (text) => {
    if (!text.trim() || !user?.id) return;
    setSaving(true);
    try {
      const res = await API.post("/health/voice-logs", {
        parent_id: user.id,
        transcript: text,
        category: categorizeNote(text),
      });
      setLogs((prev) => [res.data, ...prev]);
      setManualText("");
    } catch (err) {
      console.error("Failed to save note:", err);
    } finally {
      setSaving(false);
    }
  };

  const deleteLog = async (id) => {
    if (!window.confirm("Delete this log?")) return;
    try {
      await API.delete(`/health/voice-logs/${id}`);
      setLogs(logs.filter((log) => log.id !== id));
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

  const filteredLogs =
    filter === "All" ? logs : logs.filter((log) => log.category === filter);

  return (
    <PortalLayout
      title="Voice Quick-Log Widget"
      subtitle="Record audio notes or type silently; entries are categorized and stored automatically."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-4xl"
    >
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="pt-panel p-8 flex flex-col items-center justify-center text-center border-t-4 border-t-[#7A5AF8]">
          <button
            onClick={isRecording ? stopListening : startListening}
            aria-label={isRecording ? "Stop recording" : "Start recording"}
            className={`h-20 w-20 rounded-full flex items-center justify-center border transition-all ${
              isRecording
                ? "bg-[#E86343] border-[#E86343] text-white scale-105"
                : "bg-[#7A5AF8] border-[#7A5AF8] text-white hover:bg-[#6948E8]"
            }`}
          >
            <MicIcon className="w-7 h-7" />
          </button>
          <p className="mt-5 text-sm text-[#1b3147]">
            {isRecording ? "Listening... Tap to stop" : "Tap microphone to speak"}
          </p>
          {transcript && (
            <p className="mt-2 text-xs text-[#6948E8] max-w-xs">{transcript}</p>
          )}
          {saving && (
            <p className="text-xs text-[#226EC7] mt-2">Saving to database...</p>
          )}
        </div>

        <div className="pt-panel p-6 md:p-8 flex flex-col justify-between border-t-4 border-t-[#1B998B]">
          <div>
            <h2 className="text-base font-medium text-[#1b3147] mb-1">
              Silent Entry
            </h2>
            <p className="text-xs text-[#536373] mb-4">
              Prefer not to speak aloud? Type your observation instead.
            </p>
            <textarea
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="E.g., Aarav struggled with the loud blender noise at breakfast..."
              className="pt-input resize-none h-24"
            />
          </div>
          <button
            onClick={() => saveLog(manualText)}
            disabled={saving || !manualText.trim()}
            className="mt-4 w-full py-2.5 rounded-md bg-[#1B998B] text-white text-sm hover:bg-[#148275] transition-colors disabled:opacity-50"
          >
            Save Written Log
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-[#e4ded3]">
          <h2 className="text-lg font-normal text-[#1b3147]">Stored Logs</h2>
          <span className="text-xs text-[#536373]">{filteredLogs.length} notes</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors ${
                filter === cat
                  ? "bg-[#7A5AF8] text-white border-[#7A5AF8]"
                  : "bg-white text-[#536373] border-[#d6cfc4] hover:border-[#1b3147]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredLogs.length === 0 ? (
          <div className="bg-[#F3EFFF] border border-[#D6CBFA] rounded-md p-10 text-center">
            <p className="text-xs text-[#536373]">
              No logs found for this category.
            </p>
          </div>
        ) : (
          <div className="pt-panel divide-y divide-[#ece6dc]">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#fcfaff] transition-colors"
              >
                <div className="space-y-2 pr-4">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs bg-[#F3EFFF] text-[#6948E8] border border-[#D6CBFA]">
                    {log.category}
                  </span>
                  <p className="text-sm text-[#1b3147]">{log.transcript}</p>
                </div>
                <div className="flex md:flex-col items-center md:items-end justify-between gap-2 shrink-0">
                  <button
                    onClick={() => deleteLog(log.id)}
                    className="text-xs text-[#718090] hover:text-[#D64B2C] transition-colors"
                  >
                    Delete
                  </button>
                  <div className="text-xs text-[#536373]">
                    {new Date(log.created_at).toLocaleString("en-IN", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "numeric",
                      hour12: true,
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
