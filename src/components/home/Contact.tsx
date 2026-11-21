"use client";

import { useState, type FormEvent } from "react";
import { Instagram, Mail, WhatsApp } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import { SITE, whatsappHref } from "@/constants/site";

const PROJECT_TYPES = [
  "Website or web app",
  "AI calling agent",
  "WhatsApp automation",
  "AI integration",
  "Something else",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "");
    const brief = String(data.get("message") ?? "").trim();

    if (!name || !email || !brief) {
      setStatus("error");
      setMessage("Please add your name, email and a short brief.");
      return;
    }

    try {
      setStatus("sending");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, projectType, message: brief }),
      });
      const json = (await res.json()) as { success?: boolean; message?: string };

      if (!res.ok || !json.success) {
        throw new Error(json.message ?? "Something went wrong.");
      }

      setStatus("success");
      setMessage("Brief received. You will hear back within a working day.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : `Could not send that. Message us on WhatsApp or email ${SITE.email}.`
      );
    }
  }

  return (
    <section id="contact" className="section scroll-mt-20">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="label">Contact</p>
          <h2 className="h2 mt-4">Tell us what you need.</h2>
          <p className="body-lg mt-5 max-w-[42ch] text-muted">
            A paragraph is enough. We will reply with questions, a rough range
            and whether we are the right people for it.
          </p>

          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-8 w-full sm:w-auto"
          >
            <WhatsApp size={18} />
            Chat on WhatsApp
          </a>

          <div className="mt-8 space-y-3 border-t border-line pt-6">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="body-sm flex min-h-[44px] items-center gap-2 text-ink transition-colors hover:text-accent"
            >
              <Instagram size={17} />
              {SITE.instagramHandle}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="body-sm flex min-h-[44px] items-center gap-2 text-ink transition-colors hover:text-accent"
            >
              <Mail size={17} />
              {SITE.email}
            </a>
            <p className="body-sm text-muted">
              A voice note is fine — Hindi, Gujarati or English.
            </p>
          </div>
        </div>

        <Reveal className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="card p-6 md:p-8" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="name">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  className="field"
                  placeholder="Samir Mansuri"
                  autoComplete="name"
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="field"
                  placeholder="you@business.in"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="field-label" htmlFor="projectType">
                What do you need?
              </label>
              <select
                id="projectType"
                name="projectType"
                className="field"
                defaultValue={PROJECT_TYPES[0]}
              >
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label className="field-label" htmlFor="message">
                Short brief
              </label>
              <textarea
                id="message"
                name="message"
                className="field min-h-[132px] resize-y"
                placeholder="What the business does, what is not working, and any deadline you have."
                required
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="btn btn-primary w-full sm:w-auto"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send the brief"}
              </button>
              <p className="body-sm text-muted">
                No newsletter. No sales sequence.
              </p>
            </div>

            <div aria-live="polite" className="min-h-[24px]">
              {message ? (
                <p
                  className={`body-sm mt-4 ${
                    status === "error" ? "text-[#b3261e]" : "text-muted"
                  }`}
                >
                  {message}
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
