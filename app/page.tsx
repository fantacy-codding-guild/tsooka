"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bricolage_Grotesque } from "next/font/google";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-white placeholder-white/50 outline-none transition focus:border-[#ffe14d] focus:ring-2 focus:ring-[#ffe14d]/60";
const label = "mb-1 block text-sm font-semibold text-white";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main
      className={`${display.className} relative min-h-screen bg-[#0b0be0] text-white`}
    >
      {/* Background image */}
      <Image
        src="/images/tsooka-hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="fixed inset-0 -z-0 object-cover"
      />
      <div className="fixed inset-0 bg-[#0b0be0]/60" aria-hidden />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-5 py-12">
        <Link
          href="/"
          className="mb-6 w-fit text-sm font-semibold text-white/90 underline underline-offset-4 hover:text-[#ffe14d]"
        >
          Back to home
        </Link>

        <div className="rounded-3xl border border-white/20 bg-[#0b0be0]/75 p-6 shadow-2xl backdrop-blur-md md:p-10">
          <h1 className="text-4xl font-extrabold md:text-5xl">Contact us</h1>
          <p className="mt-2 text-white/80">
            Questions, wholesale, events or press. Tell us what you need and
            we&apos;ll reply within two working days.
          </p>

          {status === "success" ? (
            <div
              role="status"
              className="mt-8 rounded-2xl bg-[#ffe14d] p-6 text-[#0b0be0]"
            >
              <p className="text-xl font-bold">Message sent</p>
              <p className="mt-1">
                Thanks for reaching out. We&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 rounded-full bg-[#0b0be0] px-5 py-2 font-semibold text-white"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>
                    Full name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={label}>
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={label}>
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="company" className={label}>
                    Company / venue
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Bar, cafe, brand or event"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="city" className={label}>
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Bengaluru"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="enquiryType" className={label}>
                    What is this about? *
                  </label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    required
                    defaultValue=""
                    className={`${field} [&>option]:text-black`}
                  >
                    <option value="" disabled>
                      Select a topic
                    </option>
                    <option>General question</option>
                    <option>Buy for my venue or store</option>
                    <option>Events and tastings</option>
                    <option>Press and collaborations</option>
                    <option>Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contactMethod" className={label}>
                  Preferred way to reply
                </label>
                <select
                  id="contactMethod"
                  name="contactMethod"
                  defaultValue="Email"
                  className={`${field} [&>option]:text-black`}
                >
                  <option>Email</option>
                  <option>Phone call</option>
                  <option>WhatsApp</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className={label}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us how we can help"
                  className={field}
                />
              </div>

              <label className="flex items-start gap-3 text-sm text-white/90">
                <input
                  type="checkbox"
                  name="newsletter"
                  className="mt-1 h-4 w-4 accent-[#ff4fd8]"
                />
                Send me news about new flavours and events.
              </label>

              {/* Honeypot for bots: leave empty */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden
              />

              {status === "error" && (
                <p role="alert" className="rounded-xl bg-red-600 px-4 py-3">
                  Something went wrong and your message was not sent. Please try
                  again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-[#ff4fd8] px-8 py-3 text-base font-semibold text-[#0b0be0] transition hover:bg-[#ffe14d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
