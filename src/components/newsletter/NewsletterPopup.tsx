"use client";

import { useEffect, useRef } from "react";
import { MailmunchForm } from "./MailmunchForm";

const SEEN_KEY = "sy-newsletter-popup";
/** Give the visitor time with the page before asking anything. */
const MIN_DWELL_MS = 15_000;

function seen() {
  try {
    return localStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return true;
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, String(Date.now()));
  } catch {}
}

/**
 * Newsletter invitation shown once, when a desktop visitor moves the pointer
 * out through the top of the window (towards the tabs or address bar). Never
 * shown on touch screens, while another dialog is open, or when the inline
 * newsletter section is already on screen.
 */
export function NewsletterPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (seen() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const start = Date.now();

    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 0 || Date.now() - start < MIN_DWELL_MS) return;
      const dialog = dialogRef.current;
      if (!dialog || dialog.open || document.querySelector("dialog[open]")) return;
      const inline = document.getElementById("newsletter-title")?.getBoundingClientRect();
      if (inline && inline.bottom > 0 && inline.top < window.innerHeight) return;
      markSeen();
      document.removeEventListener("mouseout", onOut);
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    };

    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="popup-title"
      onClose={() => (document.documentElement.style.overflow = "")}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[min(37rem,calc(100vw-2rem))] bg-canvas p-0 text-ink shadow-[0_24px_60px_-30px_rgb(27_36_31/0.45)] backdrop:bg-night/60"
    >
      <div className="relative px-6 py-10 text-center sm:px-14">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-2 right-2 flex h-11 w-11 items-center justify-center transition-colors hover:text-sindoor"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <span
          aria-hidden
          className="mx-auto block h-10 w-12 bg-clay"
          style={{
            maskImage: "url(/brand/lotus.png)",
            WebkitMaskImage: "url(/brand/lotus.png)",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
        <h2 id="popup-title" className="text-t2 mt-4">
          Before you go
        </h2>
        <p className="muted mx-auto mt-3 max-w-[40ch]">
          Hear about Iain’s teaching schedule, course dates and new articles. Quarterly updates, unsubscribe at any time.
        </p>
        <div className="mt-7 text-left">
          <MailmunchForm />
        </div>
      </div>
    </dialog>
  );
}
