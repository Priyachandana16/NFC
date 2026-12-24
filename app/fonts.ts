import localFont from "next/font/local";

// Clash Display (headings) and Satoshi (everything else), self-hosted.
// The .woff2 files are fetched from fontshare.com by scripts/get-fonts.mjs before dev and build.

const clash = localFont({
  src: [{ path: "./fonts/ClashDisplay-Medium.woff2", weight: "500", style: "normal" }],
  variable: "--font-clash",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const satoshi = localFont({
  src: [
    { path: "./fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const fontClasses = `${clash.variable} ${satoshi.variable}`;
