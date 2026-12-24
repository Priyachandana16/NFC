"use client";

import { useEffect } from "react";

/** The top bar stays away while the box opens, and slides in at the first scroll. See .topbar in globals.css. */
export default function BarReveal() {
  useEffect(() => {
    const show = () => {
      if (window.scrollY < 12) return;
      document.documentElement.dataset.bar = "in";
      window.removeEventListener("scroll", show);
    };
    show();
    window.addEventListener("scroll", show, { passive: true });
    return () => window.removeEventListener("scroll", show);
  }, []);
  return null;
}
