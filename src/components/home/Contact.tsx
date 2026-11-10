"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Timer } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";

const PROJECT_TYPES = [
  "AI calling agent",
  "AI product / automation",
  "Web app or SaaS",
  "Design system",
  "Something else",
];

const SOCIALS = [
  { label: "X / Twitter", href: "https://x.com/kodeara_in" },
  { label: "GitHub", href: "https://github.com/kodeara" },
  { label: "Instagram", href: "https://www.instagram.com/kodeara/" },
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, projectType, message: fullMessage }),
      });
      const json = (await res.json()) as { success?: boolean; message?: string };

      if (!res.ok || !json.success) {
        throw new Error(json.message ?? "Something went wrong.");
      }

      setStatus("success");
      setMessage("Brief received. You'll hear back from a human within a day.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Couldn't send that. Email hello@kodeara.in instead."
      );
    }
  }

  return (
    <section id="contact" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <Reveal>
          <div className="grid grid-cols-12 gap-3 md:gap-4">
            {/* left — invitation */}
            <div className="bento bento-ink grain col-span-12 flex flex-col justify-between gap-10 p-6 md:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                    06 / Contact
                  </span>
                  <LogoMark size={16} className="text-[var(--accent-soft)]" />
                </div>
                <h2 className="display-2 mt-8 max-w-[15ch] text-paper">
                  Tell us what you&apos;re building.
                </h2>
                <p className="mt-4 max-w-[36ch] text-[13.5px] leading-relaxed text-white/45">
                  A short brief is enough. We&apos;ll reply with the right
                  questions, a rough scope and an honest opinion on whether AI
                  belongs in it.
                </p>
              </div>

              <div className="space-y-px overflow-hidden rounded-tile border border-white/10 bg-white/10">
                {[
                  {
                    icon: <Mail size={13} />,
                    label: "Email",
                    value: "hello@kodeara.in",
                    href: "mailto:hello@kodeara.in",
                  },
                  {
                    icon: <Timer size={13} />,
                    label: "Response",
                    value: "Within 1 business day",
                  },
                  {
                    icon: <MapPin size={13} />,
                    label: "Based in",
                    value: "Vadodara, India · IST",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 bg-[#111315] px-4 py-3"
                  >
                    <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">
                      {row.icon}
                      {row.label}
                    </span>
                    {row.href ? (
                      <a
                        href={row.href}
                        className="text-[12px] text-white/80 transition-colors hover:text-white"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span className="text-right text-[12px] text-white/70">
                        {row.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/55">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                  </span>
                  2 project slots · Q4
                </span>
                <div className="flex gap-4">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-mono text-[10px] text-white/40 transition-colors hover:text-white"
                    >
                      {social.label}
                      <ArrowUpRight
                        size={11}
                        className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* right — form */}
            <div className="bento col-span-12 flex flex-col justify-between p-6 md:p-8 lg:col-span-7">
              {status === "success" ? (
                <div className="flex flex-1 flex-col items-start justify-center gap-5 py-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink bg-ink text-paper">
                    <Check size={20} />
                  </span>
                  <div>
                    <h3 className="display-3">Brief received.</h3>
                    <p className="mt-2 max-w-[38ch] text-[14px] leading-relaxed text-muted">
                      {message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="btn btn-ghost btn-sm"
                  >
                    Send another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex items-center justify-between">
                    <span className="mono-meta text-[10px] uppercase tracking-[0.14em]">
                      Project brief
                    </span>
                    <span className="mono-meta text-[10px]">
                      * required
                    </span>
                  </div>

                  <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label className="field-label" htmlFor="name">
                        Your name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        className="field"
                        placeholder="Aarav Shah"
                        autoComplete="name"
                        required
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="email">
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="field"
                        placeholder="you@company.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="company">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        className="field"
                        placeholder="Company / product"
                        autoComplete="organization"
                      />
                    </div>
                    <div>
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
                    <div className="sm:col-span-2">
                      <label className="field-label" htmlFor="message">
                        The brief *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className="field min-h-[92px] resize-y"
                        placeholder="What are you building, who is it for, and what does success look like?"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[34ch] text-[11.5px] leading-relaxed text-muted">
                      No newsletter, no CRM sequence. Just a reply from the
                      person who would build it.
                    </p>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending…" : "Send the brief"}
                      <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div aria-live="polite" className="min-h-[18px]">
                    {status === "error" ? (
                      <p className="mt-3 text-[12px] text-[#a8392f]">
                        {message}
                      </p>
                    ) : null}
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
