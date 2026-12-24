"use client";

import { useEffect, useRef } from "react";

/** Product picture: tilts a little toward the pointer, with a soft light passing across. */
export default function Tilt({ children, mask }: { children: React.ReactNode; mask: string }) {
  const el = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // On phones there is no hover: let the light pass once when the picture comes into view.
  useEffect(() => {
    const box = el.current;
    if (!box || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          box.classList.add("seen");
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const box = el.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      box.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      box.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
    });
  };
  const leave = () => {
    cancelAnimationFrame(frame.current);
    el.current?.style.setProperty("--rx", "0deg");
    el.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div ref={el} className="tilt" onPointerMove={move} onPointerLeave={leave}>
      <div className="tilt-inner">
        {children}
        {/* the light is masked by the picture itself, so it only crosses the product */}
        <span className="tilt-light" aria-hidden="true" style={{ "--mask": `url(${mask})` } as React.CSSProperties} />
      </div>
    </div>
  );
}
