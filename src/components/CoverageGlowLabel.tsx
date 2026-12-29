"use client";

import type { CSSProperties } from "react";
import { useState } from "react";

type CoverageTheme = {
  color: string;
  matched: boolean;
};

const defaultTheme: CoverageTheme = {
  color: "#cfb45f",
  matched: false,
};

const timezoneThemes: Record<string, CoverageTheme> = {
  "Africa/Accra": { color: "#ff7a1a", matched: true },
  "Africa/Johannesburg": { color: "#ff9a3c", matched: true },
  "America/Anchorage": { color: "#ff9a3c", matched: true },
  "America/Chicago": { color: "#ff9a3c", matched: true },
  "America/Denver": { color: "#ff9a3c", matched: true },
  "America/Detroit": { color: "#ff9a3c", matched: true },
  "America/Halifax": { color: "#ff9a3c", matched: true },
  "America/Los_Angeles": { color: "#ff9a3c", matched: true },
  "America/New_York": { color: "#ff9a3c", matched: true },
  "America/Phoenix": { color: "#ff9a3c", matched: true },
  "America/Toronto": { color: "#ff9a3c", matched: true },
  "America/Vancouver": { color: "#ff9a3c", matched: true },
  "Europe/Amsterdam": { color: "#cfb45f", matched: true },
  "Europe/Berlin": { color: "#cfb45f", matched: true },
  "Europe/London": { color: "#ff9a3c", matched: true },
  "Europe/Stockholm": { color: "#cfb45f", matched: true },
};

const regionThemes: Record<string, CoverageTheme> = {
  CA: { color: "#ff9a3c", matched: true },
  DE: { color: "#cfb45f", matched: true },
  GB: { color: "#ff9a3c", matched: true },
  GH: { color: "#ff7a1a", matched: true },
  NL: { color: "#cfb45f", matched: true },
  SE: { color: "#cfb45f", matched: true },
  US: { color: "#ff9a3c", matched: true },
  ZA: { color: "#ff9a3c", matched: true },
};

function detectCoverageTheme(): CoverageTheme {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const timezoneTheme = timezoneThemes[timeZone];

  if (timezoneTheme) {
    return timezoneTheme;
  }

  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const region = languages
    .map((language) => language.split("-")[1]?.toUpperCase())
    .find((value): value is string => Boolean(value));

  return region ? regionThemes[region] ?? defaultTheme : defaultTheme;
}

type CoverageGlowLabelProps = {
  label?: string;
};

export function CoverageGlowLabel({ label = "Global Prayer Coverage" }: CoverageGlowLabelProps) {
  const [theme] = useState<CoverageTheme>(() =>
    typeof window === "undefined" ? defaultTheme : detectCoverageTheme(),
  );

  return (
    <span
      className="coverage-glow-label"
      data-coverage-match={theme.matched ? "true" : "false"}
      style={{ "--coverage-glow": theme.color } as CSSProperties}
    >
      <span className="coverage-glow-ping" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
