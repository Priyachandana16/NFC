"use client";

import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "./Icon";

type Id = "contact" | "portfolio" | "whatsapp" | "instagram" | "reviews" | "menu" | "playlist" | "link";
type Tap = { play: (id: Id) => void; destroy: () => void };
declare global {
  interface Window {
    NFCTap?: (el: HTMLElement, opt?: { start?: Id }) => Tap;
  }
}

const choices: { id: Id; label: string; icon: IconName }[] = [
  { id: "contact", label: "Contact", icon: "user" },
  { id: "portfolio", label: "Portfolio", icon: "case" },
  { id: "whatsapp", label: "WhatsApp", icon: "chat" },
  { id: "instagram", label: "Instagram", icon: "instagram" },
  { id: "reviews", label: "Google reviews", icon: "star" },
  { id: "menu", label: "Menu", icon: "menu" },
  { id: "playlist", label: "Playlist", icon: "music" },
  { id: "link", label: "Any link", icon: "link" },
];
const NEXT_MS = 3800;

/**
 * Pick a tile: the 3D card taps the 3D phone and the phone opens it (3d/tap.js).
 * It plays through the choices by itself until someone picks one.
 */
export default function TapDemo() {
  const stage = useRef<HTMLDivElement>(null);
  const tap = useRef<Tap | null>(null);
  const [active, setActive] = useState<Id>("contact");
  const [picked, setPicked] = useState(false);
  const [visible, setVisible] = useState(false);

  // Start the 3D only when it is close to the screen, so the opening stays fast.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let near = false;
    let late: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      if (!near || tap.current || !window.NFCTap) return;
      clearTimeout(late);
      el.classList.remove("no3d");
      try {
        tap.current = window.NFCTap(el, { start: "contact" });
      } catch {
        el.classList.add("no3d"); // no WebGL: a picture of the card shows instead
      }
    };
    const nearby = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near = true;
        // If the 3D file does not arrive, show a picture instead of an empty space.
        late = setTimeout(() => el.classList.add("no3d"), 6000);
        start();
        nearby.disconnect();
      },
      { rootMargin: "700px 0px" }
    );
    const onScreen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    nearby.observe(el);
    onScreen.observe(el);
    window.addEventListener("nfc3d:ready", start);
    return () => {
      clearTimeout(late);
      nearby.disconnect();
      onScreen.disconnect();
      window.removeEventListener("nfc3d:ready", start);
      tap.current?.destroy();
      tap.current = null;
    };
  }, []);

  useEffect(() => {
    if (!visible || picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      const next = choices[(choices.findIndex((c) => c.id === active) + 1) % choices.length].id;
      setActive(next);
      tap.current?.play(next);
    }, NEXT_MS);
    return () => clearTimeout(timer);
  }, [visible, picked, active]);

  return (
    <div className="demo">
      <div ref={stage} className="demo-stage" role="img" aria-label="An NFC Co. card taps a phone and the phone opens what you choose." />
      <div className="demo-tiles" role="group" aria-labelledby="opens-title">
        {choices.map((c) => (
          <button
            key={c.id}
            type="button"
            className="tile"
            aria-pressed={active === c.id}
            onClick={() => {
              setPicked(true);
              setActive(c.id);
              tap.current?.play(c.id);
            }}
          >
            <Icon name={c.icon} size={24} />
            <span>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
