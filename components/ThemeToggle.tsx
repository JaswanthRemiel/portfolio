"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

function apply(theme: string) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  // Keep the phone browser's toolbar the same colour as the page.
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg"));
}

// Switches between the winter garden (the default) and the spring one. The saved choice
// is applied before first paint by the inline script below.
export default function ThemeToggle() {
  // Added to the server's HTML only: React warns if it renders a <script> in the browser.
  const inserted = useRef(false);
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <script
        dangerouslySetInnerHTML={{
          __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`,
        }}
      />
    );
  });

  // Syncs the toolbar colour, and restores the attribute React's dev remount clears.
  useLayoutEffect(() => {
    try {
      apply(localStorage.getItem("theme") ?? "winter");
    } catch {} // storage blocked: stay on the default
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme === "winter" ? "spring" : "winter";
    apply(next);
    try {
      localStorage.setItem("theme", next);
    } catch {} // storage blocked: the switch just isn't remembered
  }

  // Phones show the icon, wider screens the word (which stays the accessible name).
  // CSS shows the label of the theme you'd switch to, so no state is needed.
  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="to-winter">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path key={a} d="M12 12V2.5M9 4l3 3 3-3" transform={`rotate(${a} 12 12)`} />
          ))}
        </svg>
        <span className="label">winter</span>
      </span>
      <span className="to-spring">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="2.5" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle key={a} cx="12" cy="5.5" r="3" transform={`rotate(${a} 12 12)`} />
          ))}
        </svg>
        <span className="label">spring</span>
      </span>
    </button>
  );
}
