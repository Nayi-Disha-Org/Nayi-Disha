import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import { ArrowLeftIcon } from "./Icons";

const ACCENT_STRIPES = {
  parent: "bg-[#E86343]",
  caretaker: "bg-[#2E86DE]",
  admin: "bg-[#7A5AF8]",
  teal: "bg-[#1B998B]",
};

export default function PortalLayout({
  title,
  subtitle,
  sectionLabel = "",
  accent = "teal",
  backTo = "/?role=parent",
  backLabel = "Back to Workspace",
  actions = null,
  maxWidth = "max-w-6xl",
  children,
}) {
  const pillColor = ACCENT_STRIPES[accent] || ACCENT_STRIPES.teal;

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1b3147] flex flex-col font-sans">
      {/* Subtle colourful rainbow top hairline for NGO warmth */}
      <div className="h-1 w-full grid grid-cols-4">
        <div className="bg-[#E86343]" />
        <div className="bg-[#E89B1E]" />
        <div className="bg-[#1B998B]" />
        <div className="bg-[#2E86DE]" />
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#fffdf9]/95 backdrop-blur border-b border-[#e4ded3]">
        <div className={`${maxWidth} mx-auto px-6 h-16 flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-4">
            <Link to={backTo} className="hover:opacity-80 transition-opacity">
              <BrandLogo theme="light" size="sm" />
            </Link>
            {sectionLabel && (
              <>
                <span className="hidden sm:inline-block h-3.5 w-px bg-[#d6cfc4]" />
                <span className="hidden sm:inline-flex items-center gap-2 text-xs text-[#536373]">
                  <span className={`h-2 w-2 rounded-full ${pillColor}`} />
                  {sectionLabel}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {actions}
            <Link
              to={backTo}
              className="inline-flex items-center gap-1.5 text-xs text-[#1b3147] bg-white border border-[#d6cfc4] rounded-md px-3.5 py-1.5 hover:border-[#1b3147] hover:bg-[#f3efe8] transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>{backLabel}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Warm Editorial Page Header */}
      <div className="border-b border-[#e4ded3] bg-[#fffdf9]">
        <div className={`${maxWidth} mx-auto px-6 pt-10 pb-9`}>
          <h1 className="text-3xl md:text-4xl font-normal tracking-[-0.03em] text-[#1b3147]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm md:text-base text-[#536373] mt-2 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main className={`flex-1 w-full ${maxWidth} mx-auto px-6 py-10`}>
        {children}
      </main>

      {/* Warm Multi-Accent Footer */}
      <footer className={`${maxWidth} w-full mx-auto px-6`}>
        <div className="border-t-2 border-[#e4ded3] py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#536373]">
          <span>© {new Date().getFullYear()} Nayi Disha</span>
          <span>Built in collaboration with Sama Foundation</span>
        </div>
      </footer>
    </div>
  );
}
