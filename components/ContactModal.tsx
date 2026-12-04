"use client";

import { useEffect, useRef, useState } from "react";
import ContactForm from "@/components/ContactForm";

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Close with Escape, lock page scroll and focus the close button while open
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Contact us"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="rounded-full bg-white px-8 py-3 text-base font-semibold text-[#CF100A] transition hover:bg-[#ffe14d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white md:rounded-none md:bg-transparent md:p-0 md:text-lg md:text-white md:underline md:underline-offset-4 md:hover:bg-transparent md:hover:text-[#ffe14d] md:focus-visible:ring-2"
      >
        <span className="md:hidden">Contact us</span>
        <span className="hidden md:inline">Contact</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={(e) => {
            // Click on the dark area outside the card closes the form
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Contact form"
            className="max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/30 bg-[#CF100A] p-6 text-white sm:p-8"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close contact form"
              className="mb-4 ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-2xl leading-none text-white transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              &times;
            </button>
            <ContactForm />
          </div>
        </div>
      )}
    </>
  );
}
