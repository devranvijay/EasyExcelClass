"use client";

import { useState } from "react";

/** Copies text to the clipboard and confirms with a short label change. */
export default function CopyButton({ text, label = "Copy formula" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      // clipboard blocked: the formula is still selectable on the page
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-10 rounded-full bg-white/10 px-4 text-sm font-medium text-white transition-transform duration-100 hover:bg-white/20 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </button>
  );
}
