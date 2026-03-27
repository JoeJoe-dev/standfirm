"use client";

/** Call cs() on any onClick that has no real destination yet */
export function cs(label?: string) {
  const name = label ? ` (${label})` : "";
  alert(`✨ Feature Coming Soon${name}!\n\nWe're working hard to bring this to you. Stay tuned for updates.`);
}
