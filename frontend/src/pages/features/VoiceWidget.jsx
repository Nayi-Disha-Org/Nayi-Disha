import React, { useState, useEffect } from "react";
import PortalLayout from "../../components/PortalLayout";
import { MicIcon, CheckIcon } from "../../components/Icons";

export default function VoiceWidget() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [savedNotes, setSavedNotes] = useState([]);

  useEffect(() => {
    // TODO: Fetch past voice logs from backend database endpoint
  }, []);

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTranscript("Listening... Speak your observation notes.");
    }
  };

  const handleSaveToDatabase = () => {
    if (!transcript) return;
    const newEntry = {
      id: Date.now(),
      text: transcript,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setSavedNotes([newEntry, ...savedNotes]);
    setTranscript("");
  };

  return (
    <PortalLayout
      title="Voice Quick-Log Widget"
      subtitle="Record quick audio notes that auto-populate into your stored behavioral log."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-3xl"
    >
      <div className="pt-panel p-8 md:p-12 flex flex-col items-center justify-center text-center mb-10 border-t-4 border-t-[#7A5AF8]">
        <button
          onClick={toggleRecording}
          aria-label={isRecording ? "Stop recording" : "Start recording"}
          className={`h-20 w-20 rounded-full flex items-center justify-center border transition-all ${
            isRecording
              ? "bg-[#E86343] border-[#E86343] text-white scale-105"
              : "bg-[#7A5AF8] border-[#7A5AF8] text-white hover:bg-[#6948E8]"
          }`}
        >
          <MicIcon className="w-7 h-7" />
        </button>

        <p className="text-sm text-[#1b3147] mt-5">
          {isRecording
            ? "Recording audio. Tap again to stop."
            : "Tap microphone to start a voice note"}
        </p>

        {transcript && (
          <div className="w-full mt-8 p-5 bg-[#F3EFFF] border border-[#D6CBFA] rounded-md text-left">
            <span className="text-xs text-[#6948E8] block mb-1.5">
              Live Transcription Preview
            </span>
            <p className="text-sm text-[#1b3147] leading-relaxed">{transcript}</p>
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleSaveToDatabase}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B998B] text-white text-xs hover:bg-[#148275] transition-colors"
              >
                <CheckIcon className="w-3.5 h-3.5" />
                <span>Save Note</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-[#e4ded3]">
          <h2 className="text-lg font-normal text-[#1b3147]">Stored Voice Logs</h2>
          <span className="text-xs text-[#536373]">{savedNotes.length} notes</span>
        </div>

        {savedNotes.length === 0 ? (
          <div className="bg-[#F3EFFF] border border-[#D6CBFA] rounded-md p-10 text-center">
            <p className="text-xs text-[#536373]">No recorded voice notes stored yet.</p>
          </div>
        ) : (
          <div className="pt-panel divide-y divide-[#ece6dc]">
            {savedNotes.map((note) => (
              <div key={note.id} className="p-4 flex justify-between items-center gap-4">
                <p className="text-sm text-[#1b3147]">{note.text}</p>
                <span className="text-xs text-[#6948E8] shrink-0">{note.timestamp}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
