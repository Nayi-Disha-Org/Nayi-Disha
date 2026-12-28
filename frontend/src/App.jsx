import React, { useState, useEffect, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import BrandLogo from "./components/BrandLogo";
import { ArrowRightIcon } from "./components/Icons";

// Auth & Settings
import RoleAuth from "./pages/auth/RoleAuth";
import AccountSettings from "./pages/AccountSettings";

// Admin Pages
import TriageInbox from "./pages/admin/TriageInbox";
import IepArchitect from "./pages/admin/IepArchitect";
import FleetTracker from "./pages/admin/FleetTracker";
import VerificationDesk from "./pages/admin/VerificationDesk.jsx";
import UserOverride from "./pages/admin/UserOverride.jsx";
import GlobalKillSwitch from "./pages/admin/GlobalKillSwitch.jsx";
import NgoOnboarding from "./pages/admin/NgoOnboarding.jsx";
import AdminFeedbackControl from "./pages/admin/AdminFeedbackControl.jsx";

// Parent Feature Pages
import AbcLogger from "./pages/features/AbcLogger";
import ChildPassport from "./pages/features/ChildPassport";
import WeatherEngine from "./pages/features/WeatherEngine";
import VoiceWidget from "./pages/features/VoiceWidget";
import LowDemandMode from "./pages/features/LowDemandMode";
import UdidGuide from "./pages/features/UdidGuide";
import ParentForum from "./pages/features/ParentForum";
import ParentFeedback from "./pages/features/ParentFeedback";
import CounselingBooking from "./pages/features/CounselingBooking";

// Caretaker Pages
import MorningHandover from "./pages/caretaker/MorningHandover";
import ClassroomRadar from "./pages/caretaker/ClassroomRadar";
import QuickStampCast from "./pages/caretaker/QuickStampCast";
import CaseloadCalendar from "./pages/caretaker/CaseloadCalendar";

const ROLE_MODULES = {
  parent: [
    {
      category: "Behavior",
      title: "ABC Behavioral Logger",
      description:
        "Structured Antecedent-Behavior-Consequence logging that helps identify triggers across daily routines.",
      to: "/features/abc-logger",
      cardClass: "bg-[#FFF1EC] hover:bg-[#FFE7DF] border-[#F6CFC2]",
      pillClass: "bg-white text-[#D64B2C] border-[#F6CFC2]",
      arrowClass: "text-[#D64B2C]",
    },
    {
      category: "Emergency Record",
      title: "Dynamic Child Passport",
      description:
        "Generate a single-page summary of emergency contacts, sensory triggers, and calming strategies for caregivers.",
      to: "/features/passport",
      cardClass: "bg-[#FFF7E6] hover:bg-[#FFEFD1] border-[#F5DAA6]",
      pillClass: "bg-white text-[#C47D0E] border-[#F5DAA6]",
      arrowClass: "text-[#C47D0E]",
    },
    {
      category: "Environment",
      title: "Weather Sensory Engine",
      description:
        "Cross-references local weather forecasts to provide proactive advisories for sensory sensitivity.",
      to: "/features/weather",
      cardClass: "bg-[#EDF5FF] hover:bg-[#DFEEFF] border-[#C5DDFB]",
      pillClass: "bg-white text-[#226EC7] border-[#C5DDFB]",
      arrowClass: "text-[#226EC7]",
    },
    {
      category: "Voice Notes",
      title: "Voice Quick-Log Widget",
      description:
        "Record quick audio observations that transcribe cleanly into your stored behavioral log.",
      to: "/features/voice-log",
      cardClass: "bg-[#F3EFFF] hover:bg-[#E9E2FF] border-[#D6CBFA]",
      pillClass: "bg-white text-[#6948E8] border-[#D6CBFA]",
      arrowClass: "text-[#6948E8]",
    },
    {
      category: "Wearable Sync",
      title: "Low-Demand Mode",
      description:
        "Simplify daily expectations on demanding days and update the connected ESP32 wearable accordingly.",
      to: "/features/low-demand",
      cardClass: "bg-[#ECF9F6] hover:bg-[#DCF4EE] border-[#BEE7DE]",
      pillClass: "bg-white text-[#148275] border-[#BEE7DE]",
      arrowClass: "text-[#148275]",
    },
    {
      category: "Benefits",
      title: "UDID & Benefit Guide",
      description:
        "Track Unique Disability ID verification status and review applicable government support schemes.",
      to: "/features/udid-guide",
      cardClass: "bg-[#FDF0F6] hover:bg-[#FCE3EE] border-[#F3C8DC]",
      pillClass: "bg-white text-[#C03B78] border-[#F3C8DC]",
      arrowClass: "text-[#C03B78]",
    },
    {
      category: "Mentorship",
      title: "Counseling Desk",
      description:
        "Schedule a direct 1-on-1 session with a Sama Foundation specialist for personalized guidance.",
      to: "/features/counseling",
      cardClass: "bg-[#EEF7FA] hover:bg-[#DFF1F7] border-[#C3E2EE]",
      pillClass: "bg-white text-[#167996] border-[#C3E2EE]",
      arrowClass: "text-[#167996]",
    },
    {
      category: "Community",
      title: "Anonymous Parent Forum",
      description:
        "Ask questions, share practical sensory tips, and connect anonymously with caregivers.",
      to: "/features/forum",
      cardClass: "bg-[#FFF7E6] hover:bg-[#FFEFD1] border-[#F5DAA6]",
      pillClass: "bg-white text-[#C47D0E] border-[#F5DAA6]",
      arrowClass: "text-[#C47D0E]",
    },
    {
      category: "Feedback",
      title: "Assessment Feedback",
      description:
        "Submit structured daily session feedback and developmental observations for caretakers.",
      to: "/features/feedback",
      cardClass: "bg-[#FFF1EC] hover:bg-[#FFE7DF] border-[#F6CFC2]",
      pillClass: "bg-white text-[#D64B2C] border-[#F6CFC2]",
      arrowClass: "text-[#D64B2C]",
    },
  ],
  caretaker: [
    {
      category: "Daily Briefing",
      title: "Morning Handover",
      description:
        "Review sleep notes, diet updates, and low-demand mode status before morning sessions begin.",
      to: "/caretaker/morning-handover",
      cardClass: "bg-[#FFF7E6] hover:bg-[#FFEFD1] border-[#F5DAA6]",
      pillClass: "bg-white text-[#C47D0E] border-[#F5DAA6]",
      arrowClass: "text-[#C47D0E]",
    },
    {
      category: "Telemetry",
      title: "Classroom Radar",
      description:
        "Monitor real-time heart rate and oxygen readings during classroom activities to prevent overload.",
      to: "/caretaker/classroom-radar",
      cardClass: "bg-[#EDF5FF] hover:bg-[#DFEEFF] border-[#C5DDFB]",
      pillClass: "bg-white text-[#226EC7] border-[#C5DDFB]",
      arrowClass: "text-[#226EC7]",
    },
    {
      category: "Parent Updates",
      title: "Quick-Stamp Cast",
      description:
        "Send concise, one-tap milestone and routine updates directly to parents in real time.",
      to: "/caretaker/quick-stamp",
      cardClass: "bg-[#ECF9F6] hover:bg-[#DCF4EE] border-[#BEE7DE]",
      pillClass: "bg-white text-[#148275] border-[#BEE7DE]",
      arrowClass: "text-[#148275]",
    },
    {
      category: "Scheduling",
      title: "Caseload Calendar",
      description:
        "Review incoming parent counseling requests, update session status, and record clinical notes.",
      to: "/caretaker/caseload",
      cardClass: "bg-[#F3EFFF] hover:bg-[#E9E2FF] border-[#D6CBFA]",
      pillClass: "bg-white text-[#6948E8] border-[#D6CBFA]",
      arrowClass: "text-[#6948E8]",
    },
  ],
  admin: [
    {
      category: "Credentials",
      title: "Verification Desk",
      description:
        "Review submitted medical certificates and process state or central UDID benefit applications.",
      to: "/admin/verification",
      cardClass: "bg-[#ECF9F6] hover:bg-[#DCF4EE] border-[#BEE7DE]",
      pillClass: "bg-white text-[#148275] border-[#BEE7DE]",
      arrowClass: "text-[#148275]",
    },
    {
      category: "Alerts",
      title: "Clinical Triage",
      description:
        "Prioritized inbox for flagged behavioral observations and wearable sensor notifications.",
      to: "/admin/triage",
      cardClass: "bg-[#FFF1EC] hover:bg-[#FFE7DF] border-[#F6CFC2]",
      pillClass: "bg-white text-[#D64B2C] border-[#F6CFC2]",
      arrowClass: "text-[#D64B2C]",
    },
    {
      category: "Hardware",
      title: "IoT Fleet Tracker",
      description:
        "Centralized diagnostics tracking battery health, sync status, and calibration for ESP32 devices.",
      to: "/admin/fleet",
      cardClass: "bg-[#EDF5FF] hover:bg-[#DFEEFF] border-[#C5DDFB]",
      pillClass: "bg-white text-[#226EC7] border-[#C5DDFB]",
      arrowClass: "text-[#226EC7]",
    },
    {
      category: "Access Control",
      title: "User Override",
      description:
        "Manage password resets, freeze compromised accounts, and resolve flagged security events.",
      to: "/admin/override",
      cardClass: "bg-[#FDF0F6] hover:bg-[#FCE3EE] border-[#F3C8DC]",
      pillClass: "bg-white text-[#C03B78] border-[#F3C8DC]",
      arrowClass: "text-[#C03B78]",
    },
    {
      category: "Continuity",
      title: "Global Kill Switch",
      description:
        "Disable non-essential external modules during an incident without interrupting core medical logs.",
      to: "/admin/killswitch",
      cardClass: "bg-[#FFF7E6] hover:bg-[#FFEFD1] border-[#F5DAA6]",
      pillClass: "bg-white text-[#C47D0E] border-[#F5DAA6]",
      arrowClass: "text-[#C47D0E]",
    },
    {
      category: "Data Governance",
      title: "Feedback & CSV Backup",
      description:
        "Export timestamped CSV backups of parent feedback and manage database reset audit logs.",
      to: "/admin/feedback-control",
      cardClass: "bg-[#FDF0F6] hover:bg-[#FCE3EE] border-[#F3C8DC]",
      pillClass: "bg-white text-[#C03B78] border-[#F3C8DC]",
      arrowClass: "text-[#C03B78]",
    },
    {
      category: "Organizations",
      title: "NGO Onboarding",
      description:
        "Provision master credentials and initialize isolated environments for partner centers.",
      to: "/admin/onboarding",
      cardClass: "bg-[#F3EFFF] hover:bg-[#E9E2FF] border-[#D6CBFA]",
      pillClass: "bg-white text-[#6948E8] border-[#D6CBFA]",
      arrowClass: "text-[#6948E8]",
    },
  ],
};

function MainApp() {
  const { user, logoutUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("role") || null;
  });
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("role") || "parent";
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const roleParam = params.get("role");

    if (roleParam) {
      setSelectedRole(roleParam);
      setActiveTab(roleParam);
    }
  }, [location]);

  if (!selectedRole) {
    const portals = [
      {
        role: "parent",
        audience: "Families",
        title: "Parent Portal",
        description:
          "Access daily ABC mood logs, child passport, weather advisories, and IEP home routines.",
        cta: "Enter Portal",
        cardClass: "bg-[#FFF1EC] hover:bg-[#FFE7DF] border-[#F6CFC2]",
        dotClass: "bg-[#E86343]",
        ctaClass: "text-[#D64B2C]",
      },
      {
        role: "caretaker",
        audience: "Caretakers & NGOs",
        title: "Caretaker Workspace",
        description:
          "Review morning handovers, monitor live classroom radar, and send updates to parents.",
        cta: "Enter Portal",
        cardClass: "bg-[#EDF5FF] hover:bg-[#DFEEFF] border-[#C5DDFB]",
        dotClass: "bg-[#2E86DE]",
        ctaClass: "text-[#226EC7]",
      },
      {
        role: "admin",
        audience: "Clinical & Operations",
        title: "Admin Dashboard",
        description:
          "Oversee clinical triage, UDID verifications, IoT wearable fleets, and NGO onboarding.",
        cta: "Enter Dashboard",
        cardClass: "bg-[#F3EFFF] hover:bg-[#E9E2FF] border-[#D6CBFA]",
        dotClass: "bg-[#7A5AF8]",
        ctaClass: "text-[#6948E8]",
      },
    ];

    return (
      <div className="min-h-screen bg-[#faf7f2] text-[#1b3147] flex flex-col font-sans">
        {/* Joyful 4-colour top ribbon */}
        <div className="h-1.5 w-full grid grid-cols-4">
          <div className="bg-[#E86343]" />
          <div className="bg-[#E89B1E]" />
          <div className="bg-[#1B998B]" />
          <div className="bg-[#2E86DE]" />
        </div>

        {/* Warm Deep-Teal Navy Hero with Clean Geometric Accents */}
        <section className="bg-[#1B3147] text-white relative overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 420"
            className="hidden lg:block absolute right-8 -bottom-16 w-[360px] h-[360px] opacity-90 pointer-events-none"
            fill="none"
          >
            <circle cx="230" cy="210" r="145" fill="#24425E" />
            <path d="M125 275 A105 105 0 0 1 335 275 Z" fill="#E86343" />
            <circle cx="295" cy="120" r="44" fill="#E89B1E" />
            <circle cx="145" cy="145" r="24" fill="#1B998B" />
          </svg>

          <header className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative z-10">
            <BrandLogo theme="dark" size="md" />
            <span className="inline-flex items-center gap-2 text-xs text-[#d6e2ee] bg-[#24425E] px-3 py-1 rounded-full">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E89B1E]" />
              Sama Foundation
            </span>
          </header>

          <div className="max-w-7xl mx-auto px-6 pt-14 pb-24 md:pt-20 md:pb-28 relative z-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.08] max-w-3xl text-white">
              Warm, thoughtful care built around every child.
            </h1>
            <p className="text-base md:text-lg text-[#cbd8e6] max-w-2xl mt-6 leading-relaxed font-normal">
              Nayi Disha brings families, caretakers, and NGO specialists together with gentle daily routines, sensory insights, and real-time support.
            </p>
          </div>
        </section>

        {/* Warm Cream Section with Playful Pastel Notched Cards */}
        <section className="flex-1 bg-[#faf7f2] py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-[#e4ded3]">
              <h2 className="text-2xl md:text-3xl font-normal tracking-[-0.02em] text-[#1b3147]">
                Select a Portal
              </h2>
              <p className="text-sm text-[#536373]">
                Choose your profile to sign in and get started.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {portals.map(
                ({ role, audience, title, description, cta, cardClass, dotClass, ctaClass }) => (
                  <button
                    key={role}
                    onClick={() => navigate(`/auth?role=${role}&mode=login`)}
                    className={`pt-notch-card group border rounded-md p-8 text-left flex flex-col justify-between min-h-[260px] focus:outline-none focus:ring-2 focus:ring-[#1b3147] ${cardClass}`}
                  >
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs text-[#536373] bg-white/85 px-2.5 py-1 rounded-full mb-5">
                        <span className={`h-2 w-2 rounded-full ${dotClass}`} />
                        <span>{audience}</span>
                      </div>
                      <h3 className="text-2xl font-normal tracking-[-0.02em] text-[#1b3147] mb-3">
                        {title}
                      </h3>
                      <p className="text-sm text-[#536373] leading-relaxed">
                        {description}
                      </p>
                    </div>

                    <div className={`mt-10 flex items-center justify-between text-sm font-medium ${ctaClass}`}>
                      <span>{cta}</span>
                      <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                )
              )}
            </div>
          </div>
        </section>

        {/* Warm Footer */}
        <footer className="max-w-7xl w-full mx-auto px-6">
          <div className="border-t-2 border-[#e4ded3] py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#536373]">
            <BrandLogo theme="light" size="sm" />
            <span>
              © {new Date().getFullYear()} Nayi Disha. Built in collaboration with Sama Foundation.
            </span>
          </div>
        </footer>
      </div>
    );
  }

  const modules = ROLE_MODULES[activeTab] || ROLE_MODULES.parent;

  const roleTheme = {
    parent: {
      label: "Parent Workspace",
      title: "Parent Dashboard",
      summary:
        "Daily behavioral logs, child passport, weather advisories, and specialist scheduling.",
      heroBg: "bg-[#1D3549]",
      dot: "bg-[#E86343]",
      badgeText: "Families & Caregivers",
    },
    caretaker: {
      label: "Caretaker Floor",
      title: "Caretaker Workspace",
      summary:
        "Morning handovers, live classroom biometric radar, and real-time parent updates.",
      heroBg: "bg-[#193852]",
      dot: "bg-[#2E86DE]",
      badgeText: "NGO & Classroom Team",
    },
    admin: {
      label: "Admin Dashboard",
      title: "Admin Dashboard",
      summary:
        "Clinical oversight, UDID verifications, IoT fleet diagnostics, and platform controls.",
      heroBg: "bg-[#232D4B]",
      dot: "bg-[#7A5AF8]",
      badgeText: "Clinical & Operations",
    },
  }[selectedRole] || {
    label: "Workspace",
    title: "Dashboard",
    summary: "",
    heroBg: "bg-[#1B3147]",
    dot: "bg-[#1B998B]",
    badgeText: "Portal",
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1b3147] font-sans flex flex-col">
      {/* 4-colour top ribbon */}
      <div className="h-1 w-full grid grid-cols-4">
        <div className="bg-[#E86343]" />
        <div className="bg-[#E89B1E]" />
        <div className="bg-[#1B998B]" />
        <div className="bg-[#2E86DE]" />
      </div>

      {/* Warm Sticky Navigation */}
      <header className="sticky top-0 z-50 bg-[#fffdf9]/95 backdrop-blur border-b border-[#e4ded3]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <BrandLogo theme="light" size="md" subtitle={roleTheme.label} />

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSelectedRole(null);
                window.history.pushState({}, "", "/");
              }}
              className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-[#d6cfc4] text-xs text-[#536373] hover:text-[#1b3147] hover:border-[#1b3147] transition-colors"
            >
              Switch Role
            </button>

            <Link
              to={`/settings?role=${selectedRole}`}
              className="px-4 py-1.5 rounded-md border border-[#1b3147] bg-white text-xs text-[#1b3147] hover:bg-[#1b3147] hover:text-white transition-colors"
            >
              Account Settings
            </Link>

            {user && (
              <button
                onClick={logoutUser}
                className="px-3.5 py-1.5 rounded-md text-xs text-[#D64B2C] hover:bg-[#FFF1EC] transition-colors hidden sm:inline-block"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Warm Colourful Editorial Hero */}
      <section className={`${roleTheme.heroBg} text-white relative overflow-hidden`}>
        <svg
          aria-hidden="true"
          viewBox="0 0 320 240"
          className="hidden lg:block absolute right-10 bottom-0 w-72 h-56 opacity-85 pointer-events-none"
          fill="none"
        >
          <circle cx="220" cy="140" r="88" fill="#2A4C69" />
          <path d="M120 240 A90 90 0 0 1 300 240 Z" fill="#1B998B" />
          <circle cx="260" cy="68" r="28" fill="#E89B1E" />
        </svg>

        <div className="max-w-7xl mx-auto px-6 py-14 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs text-[#e2ecf5] bg-white/10 px-3 py-1 rounded-full mb-4">
              <span className={`h-2 w-2 rounded-full ${roleTheme.dot}`} />
              {roleTheme.badgeText}
            </span>
            <h1 className="text-4xl md:text-5xl font-normal tracking-[-0.03em] leading-[1.08] text-white">
              {roleTheme.title}
            </h1>
            <p className="text-base md:text-lg text-[#cbd8e6] mt-4 leading-relaxed">
              {roleTheme.summary}
            </p>
          </div>

          {user && (
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-md px-5 py-3.5">
              <div className="text-xs text-[#cbd8e6]">Welcome back</div>
              <div className="text-lg font-normal text-white mt-0.5">{user.full_name}</div>
            </div>
          )}
        </div>
      </section>

      {/* Main Modules Grid */}
      <section id="dashboard" className="flex-1 bg-[#faf7f2] py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-[#e4ded3]">
            <h2 className="text-2xl font-normal tracking-[-0.02em] text-[#1b3147]">
              Workspace Modules
            </h2>
            <span className="text-xs text-[#536373]">
              {modules.length} tools ready
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map(({ category, title, description, to, cardClass, pillClass, arrowClass }) => (
              <Link
                key={to}
                to={to}
                className={`pt-notch-card group border rounded-md p-7 flex flex-col justify-between min-h-[220px] ${cardClass}`}
              >
                <div>
                  <span className={`inline-block text-xs px-2.5 py-0.5 rounded-full border mb-4 ${pillClass}`}>
                    {category}
                  </span>
                  <h3 className="text-xl font-normal tracking-[-0.02em] text-[#1b3147] mb-2.5">
                    {title}
                  </h3>
                  <p className="text-sm text-[#536373] leading-relaxed">
                    {description}
                  </p>
                </div>

                <div className={`mt-8 flex items-center justify-between text-xs font-medium ${arrowClass}`}>
                  <span>Open</span>
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Footer */}
      <footer id="contact" className="max-w-7xl w-full mx-auto px-6 mt-auto">
        <div className="border-t-2 border-[#e4ded3] py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#536373]">
          <BrandLogo theme="light" size="sm" />
          <span>
            © {new Date().getFullYear()} Nayi Disha. Built in collaboration with Sama Foundation.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainApp />} />
          <Route path="/auth" element={<RoleAuth />} />
          <Route path="/settings" element={<AccountSettings />} />

          {/* Admin Routes */}
          <Route path="/admin/triage" element={<TriageInbox />} />
          <Route path="/admin/iep" element={<IepArchitect />} />
          <Route path="/admin/fleet" element={<FleetTracker />} />
          <Route path="/admin/verification" element={<VerificationDesk />} />
          <Route path="/admin/override" element={<UserOverride />} />
          <Route path="/admin/killswitch" element={<GlobalKillSwitch />} />
          <Route path="/admin/onboarding" element={<NgoOnboarding />} />
          <Route path="/admin/feedback-control" element={<AdminFeedbackControl />} />

          {/* Parent Feature Routes */}
          <Route path="/features/abc-logger" element={<AbcLogger />} />
          <Route path="/features/passport" element={<ChildPassport />} />
          <Route path="/features/weather" element={<WeatherEngine />} />
          <Route path="/features/voice-log" element={<VoiceWidget />} />
          <Route path="/features/low-demand" element={<LowDemandMode />} />
          <Route path="/features/udid-guide" element={<UdidGuide />} />
          <Route path="/features/forum" element={<ParentForum />} />
          <Route path="/features/feedback" element={<ParentFeedback />} />
          <Route path="/features/counseling" element={<CounselingBooking />} />

          {/* Caretaker Routes */}
          <Route path="/caretaker/morning-handover" element={<MorningHandover />} />
          <Route path="/caretaker/classroom-radar" element={<ClassroomRadar />} />
          <Route path="/caretaker/quick-stamp" element={<QuickStampCast />} />
          <Route path="/caretaker/caseload" element={<CaseloadCalendar />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
