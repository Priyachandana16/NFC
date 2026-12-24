"use client";

import { useEffect } from "react";

/**
 * Home page top bar, in three steps (styles: .topbar in globals.css):
 * nothing while the box opens, then the logo and links drop in, then the bar itself appears on scroll.
 */
export default function BarReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const show = () => {
      if (window.scrollY > 12) root.dataset.bar = "in";
      else if (root.dataset.bar === "in") root.dataset.bar = "items"; // back at the top: links stay, bar fades
    };
    const items = () => {
      if (!root.dataset.bar) root.dataset.bar = "items";
    };
    show();
    // If the 3D cannot run, the links still arrive.
    const late = setTimeout(items, 9000);
    window.addEventListener("scroll", show, { passive: true });
    window.addEventListener("intro:done", items);
    return () => {
      clearTimeout(late);
      window.removeEventListener("scroll", show);
      window.removeEventListener("intro:done", items);
    };
  }, []);
  return null;
}
