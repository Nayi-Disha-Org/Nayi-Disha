import React from "react";

/**
 * Warm, joyful geometric compass-sun mark & wordmark for Nayi Disha.
 * Preserves the exact Inter typography while introducing child-friendly NGO colours.
 */
export default function BrandLogo({ theme = "light", size = "md", subtitle = null }) {
  const isDark = theme === "dark";
  const iconSize = size === "lg" ? 30 : size === "sm" ? 22 : 25;
  const textClass =
    size === "lg"
      ? "text-xl font-normal tracking-[-0.03em]"
      : size === "sm"
      ? "text-[15px] font-normal tracking-[-0.025em]"
      : "text-[18px] font-normal tracking-[-0.03em]";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="14"
          cy="15.5"
          r="8"
          stroke="#E89B1E"
          strokeWidth="2.1"
        />
        <path
          d="M7.5 21.5L14 6.5L20.5 21.5"
          stroke={isDark ? "#FF8A65" : "#E86343"}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="6.5" r="2" fill="#1B998B" />
      </svg>

      <div className="flex items-baseline gap-2.5 leading-none">
        <span className={`${textClass} ${isDark ? "text-white" : "text-[#1b3147]"}`}>
          Nayi Disha
        </span>
        {subtitle && (
          <span
            className={`text-xs font-normal ${
              isDark ? "text-[#b6c6d6]" : "text-[#536373]"
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
