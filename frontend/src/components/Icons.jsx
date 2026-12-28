import React from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
};

export const ArrowRightIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M2.5 8h11M9.5 4l4 4-4 4" />
  </svg>
);

export const ArrowLeftIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M13.5 8h-11M6.5 4l-4 4 4 4" />
  </svg>
);

export const ArrowUpRightIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
  </svg>
);

export const ActivityIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M2 12h4l3-7 5 14 3-7h5" />
  </svg>
);

export const FileTextIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M14 2H6v20h12V6l-4-4z" />
    <path d="M14 2v4h4M8 13h8M8 17h5" />
  </svg>
);

export const PassportIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3" y="4" width="18" height="16" />
    <circle cx="9" cy="11" r="2.5" />
    <path d="M5.5 17c.5-2 2-3 3.5-3s3 1 3.5 3M14 10h4M14 14h4" />
  </svg>
);

export const CloudIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M6.5 18h11a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.2 8.5 4.5 4.5 0 0 0 6.5 18z" />
  </svg>
);

export const MicIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="9" y="3" width="6" height="10" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
  </svg>
);

export const SlidersIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
  </svg>
);

export const LandmarkIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M3 21h18M4 18h16M6 18V10M10 18V10M14 18V10M18 18V10M12 3l9 5H3l9-5z" />
  </svg>
);

export const UsersIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M17 14.5c2.5 0 4.5 1.5 4.5 4.5" />
  </svg>
);

export const SunriseIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3v4M5.6 7.6l2.8 2.8M18.4 7.6l-2.8 2.8M3 17h18M7 17a5 5 0 0 1 10 0M5 21h14" />
  </svg>
);

export const RadioIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="2" />
    <path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2" />
  </svg>
);

export const ZapIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
  </svg>
);

export const CalendarIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3" y="5" width="18" height="16" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);

export const ShieldIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 2L4 5v6.5c0 5.1 3.4 9.5 8 10.5 4.6-1 8-5.4 8-10.5V5l-8-3z" />
  </svg>
);

export const CpuIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="6" y="6" width="12" height="12" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </svg>
);

export const PowerIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3v9M17.5 6.5a8 8 0 1 1-11 0" />
  </svg>
);

export const BuildingIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 21h16M6 21V4h12v17M10 8h1M13 8h1M10 12h1M13 12h1M10 21v-4h4v4" />
  </svg>
);

export const AlertIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3L2 20h20L12 3zM12 10v4M12 17.5v.5" />
  </svg>
);

export const PrinterIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="7" />
  </svg>
);

export const CheckIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 12.5l5.5 5.5L20 6" />
  </svg>
);

export const SettingsIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1" />
  </svg>
);

export const DownloadIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3v12M7 10l5 5 5-5M4 17v3h16v-3" />
  </svg>
);

export const RefreshIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M20 11a8 8 0 0 0-14.5-4.5M4 4v5h5M4 13a8 8 0 0 0 14.5 4.5M20 20v-5h-5" />
  </svg>
);

export const ChevronDownIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const ChevronUpIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M18 15l-6-6-6 6" />
  </svg>
);

export const DatabaseIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
  </svg>
);

export const MessageIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 4h16v12H8l-4 4V4z" />
  </svg>
);

export const ThumbsUpIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M7 11v9H3v-9h4zm0 0l4-7a2 2 0 0 1 3 1.8V9h5.5a2 2 0 0 1 2 2.3l-1.2 7a2 2 0 0 1-2 1.7H7" />
  </svg>
);

export const SearchIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="11" cy="11" r="7" />
    <path d="M16.5 16.5L21 21" />
  </svg>
);

export const SendIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

export const HistoryIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2" />
  </svg>
);
