// Small winter touches. Turn all of them off with `winter: false` in lib/site.ts.
import { site } from "@/lib/site";

/** Slowly melting snow on top of whatever it wraps (a button). */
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
      <i className="drip d1" aria-hidden="true" />
      <i className="drip d2" aria-hidden="true" />
      <i className="drip d3" aria-hidden="true" />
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

/** A small real-looking snowman, standing on the edge of a section. */
export function Snowman() {
  if (!site.winter) return null;
  // eslint-disable-next-line @next/next/no-img-element -- small decoration, already sized
  return <img className="snowman" src="/brand/snowman.webp" alt="" width={360} height={396} loading="lazy" />;
}
