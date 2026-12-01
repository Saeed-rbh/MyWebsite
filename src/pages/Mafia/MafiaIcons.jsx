import React from "react";

export function RoleIcon({ roleKey, size = 22, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": "true",
  };

  switch (roleKey) {
    case "godfather":
      // Classic fedora hat & brim
      return (
        <svg {...common}>
          <path d="M3 16c3.5-1.4 14.5-1.4 18 0" />
          <path d="M6.5 15.5 8.2 8.2a1.6 1.6 0 0 1 2.2-1.1L12 7.8l1.6-.7a1.6 1.6 0 0 1 2.2 1.1l1.7 7.3" />
          <path d="M7.2 12.6h9.6" />
          <circle cx="12" cy="18.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case "drLecter":
      // Mafia Doctor shield & pulse
      return (
        <svg {...common}>
          <path d="M12 3l8 4.2v5.3c0 4.8-3.3 7.9-8 9.5-4.7-1.6-8-4.7-8-9.5V7.2L12 3z" />
          <path d="M8.5 12.2h2.2l1.2-2.7 1.8 5 1.1-2.3h1.7" />
        </svg>
      );

    case "silencer":
      // Natasha / Silencer — muted speaker wave
      return (
        <svg {...common}>
          <path d="M11 5 6.5 9H3.5v6h3L11 19V5z" />
          <path d="m15.5 9.5 5 5" />
          <path d="m20.5 9.5-5 5" />
        </svg>
      );

    case "simpleMafia":
      // Domino mask
      return (
        <svg {...common}>
          <path d="M3.5 10.5c2-2.2 5.2-2.5 8.5-1 3.3-1.5 6.5-1.2 8.5 1 .6 3.5-1.6 6.2-4.8 6.2-1.7 0-2.8-.9-3.7-2-.9 1.1-2 2-3.7 2-3.2 0-5.4-2.7-4.8-6.2z" />
          <path d="M7.2 12.2h2.2" />
          <path d="M14.6 12.2h2.2" />
        </svg>
      );

    case "doctor":
      // Medical cross inside rounded crest
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <path d="M12 8.5v7" />
          <path d="M8.5 12h7" />
        </svg>
      );

    case "detective":
      // Magnifying glass
      return (
        <svg {...common}>
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="M15.5 15.5 20 20" />
          <path d="M8.8 9.2a2.5 2.5 0 0 1 3.2-.6" />
        </svg>
      );

    case "sniper":
      // Precision crosshair reticle
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="7.5" />
          <circle cx="12" cy="12" r="2.2" />
          <path d="M12 2.5v3" />
          <path d="M12 18.5v3" />
          <path d="M2.5 12h3" />
          <path d="M18.5 12h3" />
        </svg>
      );

    case "dieHard":
      // Reinforced chevron armor shield
      return (
        <svg {...common}>
          <path d="M12 2.8 19.5 6v5.8c0 5-3.2 8.2-7.5 9.7-4.3-1.5-7.5-4.7-7.5-9.7V6L12 2.8z" />
          <path d="M9 11.8 12 9l3 2.8" />
          <path d="M9 15.2 12 12.4l3 2.8" />
        </svg>
      );

    case "mayor":
      // Civic gavel / pillars of city hall
      return (
        <svg {...common}>
          <path d="M4 9.5 12 4l8 5.5" />
          <path d="M5 9.5h14" />
          <path d="M7.5 9.5v7.5" />
          <path d="M12 9.5v7.5" />
          <path d="M16.5 9.5v7.5" />
          <path d="M4 19.5h16" />
        </svg>
      );

    case "civilian":
    default:
      // Citizen silhouette
      return (
        <svg {...common}>
          <circle cx="12" cy="8.2" r="3.4" />
          <path d="M5.5 19.5c1.2-3.4 3.6-5.1 6.5-5.1s5.3 1.7 6.5 5.1" />
        </svg>
      );
  }
}

export function TabIcon({ kind, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  if (kind === "roster") {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.8 18.5c1-2.8 2.8-4.2 5.2-4.2s4.2 1.4 5.2 4.2" />
        <circle cx="16.8" cy="9.2" r="2.3" />
        <path d="M15.5 14.6c2 .2 3.6 1.4 4.5 3.6" />
      </svg>
    );
  }

  if (kind === "night") {
    return (
      <svg {...common}>
        <path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M7 6h12" />
      <path d="M7 12h12" />
      <path d="M7 18h8" />
      <circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
