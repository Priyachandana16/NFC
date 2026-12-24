// Small winter touches. Turn all of them off with `winter: false` in lib/site.ts.
import { site } from "@/lib/site";

/** Snow resting on top of whatever it wraps (a button). */
export function Snowy({ children }: { children: React.ReactNode }) {
  if (!site.winter) return children;
  return (
    <span className="snowy">
      {children}
      <svg className="snowy-cap" viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M10 11 C12 6 20 4 27 4.500 C33 1 45 .8 53 3 C62 .6 76 1 84 3 C94 .8 108 .8 116 3 C124 1 135 2 139 4.500 C146 4.500 150 7 151 11 C150 14 145 13.500 142 11.500 C138 10.500 135 14.500 130 13.500 C125 12 122 10 116 11 C109 12 107 17.500 101 16.500 C95 15 94 10.500 87 10.500 C79 10.500 76 13.500 69 12.500 C62 11.500 60 10 54 11 C47 12.500 45 18.500 38.500 17 C33 15.500 33 11 27 11 C21 11 18 15 14 14.500 C11 14 9.500 13 10 11 Z"
          fill="#fff" stroke="#bfd4f2" strokeWidth="1" vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** A tiny red bow, tied on the shoulder of the logo. */
export function Bow() {
  if (!site.winter) return null;
  return (
    <svg className="bow" viewBox="0 0 48 40" aria-hidden="true">
      <path d="M22 19 L12 37 L18 34.500 L21 39 L27 21 Z" fill="#b3122a" />
      <path d="M26 19 L36 37 L30 34.500 L27 39 L21 21 Z" fill="#c9162f" />
      <path d="M23 16 C16 5 6 2 3 6 C0 11 2 23 6 26 C10 28 18 23 23 18 Z" fill="#de2340" />
      <path d="M25 16 C32 5 42 2 45 6 C48 11 46 23 42 26 C38 28 30 23 25 18 Z" fill="#de2340" />
      <path d="M22 16 C16 12 11 11 7 12 C11 14 16 16 22 18 Z M26 16 C32 12 37 11 41 12 C37 14 32 16 26 18 Z" fill="#a80f26" opacity=".55" />
      <rect x="19" y="11.500" width="10" height="11" rx="4" fill="#c9162f" />
    </svg>
  );
}

/** A small snowman looking over the edge of a section. */
export function Snowman() {
  if (!site.winter) return null;
  return (
    <svg className="snowman" viewBox="0 0 120 130" aria-hidden="true">
      <defs>
        <radialGradient id="snowball" cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".6" stopColor="#f3f8ff" />
          <stop offset="1" stopColor="#c3d7f3" />
        </radialGradient>
      </defs>
      <path d="M26 104 L6 84 M13 91 L4 93 M94 104 L114 82 M107 90 L117 92" stroke="#6b4a35" strokeWidth="3.500" strokeLinecap="round" fill="none" />
      <circle cx="60" cy="118" r="38" fill="url(#snowball)" />
      <circle cx="60" cy="54" r="30" fill="url(#snowball)" />
      <path d="M32 34 C32 12 88 12 88 34 Z" fill="#1262e8" />
      <rect x="28" y="29" width="64" height="12" rx="6" fill="#fff" stroke="#c3d7f3" />
      <circle cx="60" cy="13" r="8" fill="#fff" stroke="#c3d7f3" />
      <circle cx="49" cy="53" r="3.200" fill="#071b4d" />
      <circle cx="71" cy="53" r="3.200" fill="#071b4d" />
      <path d="M59 58 L80 63.500 L59 66 Z" fill="#f08a3c" />
      <path d="M48 68 C53 74 65 75 71 70" stroke="#071b4d" strokeWidth="2.400" strokeLinecap="round" fill="none" />
      <path d="M31 78 C45 88 75 88 89 78 L91 87 C76 97 44 97 29 87 Z" fill="#de2340" />
      <path d="M76 88 L86 114 L74 117 L68 91 Z" fill="#c9162f" />
    </svg>
  );
}
