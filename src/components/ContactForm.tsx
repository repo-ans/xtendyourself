"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { siteInfo } from "@/lib/nav";
import { TelLink, SmsLink } from "@/components/ContactLinks";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  if (status === "sent") {
    return (
      <div className="text-center">
        <p className="text-lg font-semibold text-teal-dark">Thank you! Your message has been sent.</p>
        <p className="mt-2 text-sm text-ink/70">Niki will reply within 24 hours.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setStatus("sending");

        const formData = new FormData(e.currentTarget);
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.get("name"),
              email: formData.get("email"),
              phone: formData.get("phone"),
              message: formData.get("message"),
              company: formData.get("company"),
            }),
          });

          if (!res.ok) {
            setStatus("error");
            return;
          }

          const data = await res.json();
          if (!data.success) {
            setStatus("error");
            return;
          }

          setStatus("sent");
          trackEvent("form_submit_success", { form_name: "contact" });
        } catch {
          setStatus("error");
        }
      }}
      className="space-y-5"
    >
      {status === "error" && (
        <p className="rounded border border-orange/40 bg-orange/10 px-4 py-3 text-sm text-ink/80">
          Sorry, your message could not be sent. Please call{" "}
          <TelLink className="font-semibold text-teal-dark hover:underline">{siteInfo.phone}</TelLink> or text{" "}
          <SmsLink className="font-semibold text-teal-dark hover:underline">{siteInfo.text}</SmsLink> instead.
        </p>
      )}

      {/* Honeypot — hidden from sighted users and screen readers, left blank by real visitors. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold text-teal-dark">
          Name (First and Last Names) *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded border border-ink/15 px-4 py-2 outline-none focus:border-teal-dark"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold text-teal-dark">
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded border border-ink/15 px-4 py-2 outline-none focus:border-teal-dark"
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-teal-dark">
          Phone Number *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className="w-full rounded border border-ink/15 px-4 py-2 outline-none focus:border-teal-dark"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold text-teal-dark">
          Message to Niki
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full rounded border border-ink/15 px-4 py-2 outline-none focus:border-teal-dark"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-sm bg-orange px-8 py-3 text-sm font-semibold tracking-wide text-white uppercase transition hover:bg-coral cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
