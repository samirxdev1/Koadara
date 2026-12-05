"use client";

import { useState, type FormEvent } from "react";
import { CTA, site, whatsappHref } from "@/config/site";
import { ArrowUpRight, Check, Whatsapp } from "@/components/icons";

const PROJECT_TYPES = [
  "Website development",
  "Software development",
  "AI automation",
  "AI Calling Agent",
  "WhatsApp Automation",
  "Graphic design / video / social",
  "Something else",
];

type Status = "idle" | "sending" | "success" | "error";

/**
 * Contact form. Posts to the existing `/api/contact` backend — the payload
 * shape (`name`, `email`, `projectType`, `message`) is unchanged.
 * Spam protection is a hidden honeypot field, so no CAPTCHA library is needed.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot — real users never fill this in.
    if (String(data.get("botField") ?? "").trim() !== "") {
      setStatus("success");
      setMessage("Thanks — your message is on its way.");
      form.reset();
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "");
    const company = String(data.get("company") ?? "").trim();
    const brief = String(data.get("message") ?? "").trim();
    const fullMessage = company ? `${brief}\n\nCompany: ${company}` : brief;

    if (!name || !email || !brief) {
      setStatus("error");
      setMessage("Please add your name, email and a short brief.");
      return;
    }

    try {
      setStatus("sending");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, projectType, message: fullMessage }),
      });
      const json = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !json.success) {
        throw new Error(json.message ?? "Something went wrong.");
      }

      setStatus("success");
      setMessage("Brief received. You'll hear back from a human within a day.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : `Couldn't send that. Email ${site.email} instead.`
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex h-full min-h-[320px] flex-col items-start justify-center gap-5"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
          <Check size={22} />
        </span>
        <div>
          <p className="display-3">Brief received.</p>
          <p className="mt-3 max-w-[40ch] text-[14px] leading-relaxed text-muted">
            {message}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={WA ?? CTA.primary.href}
            {...(WA ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn btn-ghost btn-sm"
          >
            <Whatsapp size={15} />
            Chat on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setMessage("");
            }}
            className="btn btn-ghost btn-sm"
          >
            Send another brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            Your name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Full name"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="field-label">
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="field-label">
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="contact-type" className="field-label">
            What do you need?
          </label>
          <select
            id="contact-type"
            name="projectType"
            defaultValue={PROJECT_TYPES[0]}
            className="field"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="field-label">
          Project brief *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="What are you building, and what does success look like?"
          className="field resize-none"
        />
      </div>

      {/* honeypot — hidden from users and assistive tech */}
      <div hidden aria-hidden="true">
        <label htmlFor="botField">Leave this field empty</label>
        <input
          id="botField"
          name="botField"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === "error" && message ? (
        <p role="alert" className="text-[13px] text-accent">
          {message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send the brief"}
          <ArrowUpRight size={15} />
        </button>
        <p className="mono max-w-[34ch]">
          Or email {site.email} · we reply within one working day.
        </p>
      </div>
    </form>
  );
}
