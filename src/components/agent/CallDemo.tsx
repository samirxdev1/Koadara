"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Waveform from "@/components/ui/Waveform";
import { Check, ArrowUpRight, Play } from "@/components/ui/icons";

type Turn = { role: "agent" | "caller"; text: string };

type Scenario = {
  id: string;
  label: string;
  context: string;
  duration: string;
  turns: Turn[];
  outcome: { label: string; value: string }[];
};

const SCENARIOS: Scenario[] = [
  {
    id: "sales",
    label: "New enquiry",
    context: "Inbound call from a website enquiry",
    duration: "2:14",
    turns: [
      { role: "agent", text: "Good afternoon, this is Aria at Kodeara. Am I speaking with Rahul?" },
      { role: "caller", text: "Yes — I filled the form about the calling agent." },
      { role: "agent", text: "Thanks Rahul. Are you replacing a receptionist, or covering calls outside office hours?" },
      { role: "caller", text: "After hours mostly. We miss calls after seven." },
      { role: "agent", text: "Understood. Can I book fifteen minutes with Samir tomorrow afternoon?" },
      { role: "caller", text: "Tomorrow after four works." },
      { role: "agent", text: "Booked for 4:30. The invite and a short summary are on the way. Anything else?" },
      { role: "caller", text: "No, that's all. Thanks." },
    ],
    outcome: [
      { label: "Intent", value: "New business · voice agent" },
      { label: "Caller", value: "Rahul · 20 staff" },
      { label: "Urgency", value: "This month" },
      { label: "Next step", value: "Demo · tomorrow 16:30" },
      { label: "CRM", value: "Lead + summary saved" },
    ],
  },
  {
    id: "booking",
    label: "Rescheduling",
    context: "Existing customer moving an appointment",
    duration: "1:38",
    turns: [
      { role: "caller", text: "Hi, I need to move my appointment." },
      { role: "agent", text: "Of course. Can I take the phone number on the booking?" },
      { role: "caller", text: "Nine zero… eight eight four." },
      { role: "agent", text: "Found it — Tuesday at 10 with Dr. Mehta. Which day works better?" },
      { role: "caller", text: "Thursday morning, if possible." },
      { role: "agent", text: "Thursday 9:40 is open. Shall I move it and send the confirmation?" },
      { role: "caller", text: "Yes please." },
      { role: "agent", text: "Moved. You will get a WhatsApp confirmation in a moment." },
    ],
    outcome: [
      { label: "Intent", value: "Reschedule appointment" },
      { label: "Caller", value: "Existing patient" },
      { label: "Urgency", value: "This week" },
      { label: "Next step", value: "Thursday 09:40" },
      { label: "CRM", value: "Calendar updated" },
    ],
  },
  {
    id: "support",
    label: "Order support",
    context: "Delayed delivery on an existing order",
    duration: "1:52",
    turns: [
      { role: "caller", text: "My order hasn't arrived and it's been a week." },
      { role: "agent", text: "Sorry about that. Can I get the order number?" },
      { role: "caller", text: "Four eight two one." },
      { role: "agent", text: "Thanks. It is with the courier, delayed by two days. I can raise a priority trace or refund the shipping." },
      { role: "caller", text: "Raise the trace, and send updates on WhatsApp." },
      { role: "agent", text: "Done — trace raised and WhatsApp updates on. A person follows up if it has not moved by tomorrow." },
      { role: "caller", text: "Perfect, thank you." },
    ],
    outcome: [
      { label: "Intent", value: "Delivery delay" },
      { label: "Order", value: "#4821" },
      { label: "Urgency", value: "Today" },
      { label: "Next step", value: "Priority trace raised" },
      { label: "CRM", value: "Ticket created" },
    ],
  },
];

export default function CallDemo() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [visible, setVisible] = useState(2);
  const [playing, setPlaying] = useState(false);
  const [armed, setArmed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const scenario = SCENARIOS[scenarioIndex];
  const total = scenario.turns.length;
  const finished = visible >= total;
  const progress = useMemo(
    () => Math.round((Math.min(visible, total) / total) * 100),
    [visible, total]
  );

  // Respect reduced motion: show the whole transcript, never autoplay.
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(total);
      setPlaying(false);
    }
  }, [total]);

  // Nothing plays until the visitor asks for it.
  useEffect(() => {
    if (armed) setPlaying(true);
  }, [armed]);

  useEffect(() => {
    if (!playing) return;
    if (visible >= total) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setVisible((v) => Math.min(v + 1, total)), 1900);
    return () => clearTimeout(t);
  }, [playing, visible, total]);

  function selectScenario(index: number) {
    setScenarioIndex(index);
    setVisible(2);
    setPlaying(armed);
  }

  function restart() {
    setVisible(2);
    setPlaying(true);
  }

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="section scroll-mt-20 border-b border-line"
    >
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label">Sample call</p>
            <h2 className="h2 mt-4">Hear how a call actually goes.</h2>
          </div>
          <p className="body text-muted md:col-span-5">
            Three scenarios we build most often. Play one, read the transcript
            and see what reaches your CRM at the end.
          </p>
        </div>

        <div className="card mt-10 overflow-hidden">
          {!armed ? (
            <div className="flex flex-col items-center justify-center gap-6 px-6 py-16 text-center md:py-20">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-accent">
                <Play size={16} />
              </span>
              <div>
                <p className="text-[19px] font-semibold tracking-[-0.01em]">
                  A sample call, start to finish
                </p>
                <p className="body-sm mx-auto mt-2 max-w-[46ch] text-muted">
                  Three scenarios, the transcript and what lands in your CRM.
                  Nothing plays until you press play.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setArmed(true)}
                className="btn btn-primary"
              >
                <Play size={14} />
                Play a sample call
              </button>
              <p className="text-[13px] text-muted">
                Transcript simulated for demonstration.
              </p>
            </div>
          ) : (
          <div className="grid lg:grid-cols-[1.4fr_1fr]">
            <div className="border-b border-line p-5 md:p-7 lg:border-b-0 lg:border-r">
              <div className="flex flex-wrap gap-2">
                {SCENARIOS.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectScenario(i)}
                    aria-pressed={i === scenarioIndex}
                    className={`min-h-[40px] rounded-lg border px-3 text-[14px] transition-colors ${
                      i === scenarioIndex
                        ? "border-ink bg-ink text-paper"
                        : "border-line text-muted hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-start justify-between gap-4 border-b border-line pb-4">
                <div>
                  <p className="text-[15px] font-medium">Aria · Kodeara agent</p>
                  <p className="body-sm text-muted">{scenario.context}</p>
                </div>
                <span className="shrink-0 text-[13px] tabular-nums text-muted">
                  {scenario.duration}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-4 rounded-lg border border-line bg-surface-2 px-4 py-3">
                <Waveform bars={36} className="h-7 flex-1 text-accent" />
                <span className="hidden shrink-0 text-[12px] font-medium uppercase tracking-[0.06em] text-muted sm:block">
                  English + Hindi
                </span>
              </div>

              <div
                className="mt-4 flex min-h-[210px] flex-col justify-end gap-3 md:min-h-[240px]"
                aria-label="Simulated call transcript"
                aria-live="polite"
              >
                {scenario.turns
                  .map((turn, index) => ({ ...turn, index }))
                  .filter((turn) => turn.index < visible)
                  .slice(-4)
                  .map((turn) => {
                    const isAgent = turn.role === "agent";
                    return (
                      <div
                        key={turn.index}
                        className={`line-enter flex ${
                          isAgent ? "justify-start" : "justify-end"
                        }`}
                      >
                        <div className="max-w-[86%]">
                          <p className="mb-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-muted">
                            {isAgent ? "Aria" : "Caller"}
                          </p>
                          <p
                            className={`body-sm rounded-lg px-4 py-3 ${
                              isAgent
                                ? "rounded-tl-sm bg-surface-2 text-ink"
                                : "rounded-tr-sm bg-ink text-paper"
                            }`}
                          >
                            {turn.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                {!finished && playing ? (
                  <p className="flex items-center gap-2 pt-1 text-[12px] font-medium uppercase tracking-[0.06em] text-muted">
                    <Waveform bars={4} className="h-3 w-4 text-accent" />
                    Aria is listening
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <div className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-1 bg-accent transition-[width] duration-700 ease-smooth"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="btn btn-ghost btn-sm"
                      aria-label={playing ? "Pause simulation" : "Play simulation"}
                    >
                      {playing ? "Pause" : "Play"}
                    </button>
                    <button
                      type="button"
                      onClick={restart}
                      className="btn btn-ghost btn-sm"
                    >
                      Restart
                    </button>
                  </div>
                  <span className="text-[13px] text-muted">
                    {Math.min(visible, total)} / {total} turns
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 bg-surface-2 p-5 md:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="label">Call outcome</span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[12px] font-medium ${
                      finished
                        ? "border-accent/40 bg-accent-soft text-accent-text"
                        : "border-line text-muted"
                    }`}
                  >
                    {finished ? <Check size={12} /> : null}
                    {finished ? "Resolved by AI" : "In progress"}
                  </span>
                </div>

                <dl className="mt-5 divide-y divide-line border-t border-line">
                  {scenario.outcome.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-4 py-3"
                    >
                      <dt className="body-sm text-muted">{row.label}</dt>
                      <dd className="max-w-[60%] text-right text-[15px] leading-snug">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 rounded-lg border border-line bg-surface p-4">
                  <p className="label">Actions taken</p>
                  <ul className="mt-3 space-y-2">
                    {[
                      "Calendar invite sent",
                      "CRM record created",
                      "WhatsApp confirmation queued",
                    ].map((action) => (
                      <li
                        key={action}
                        className="flex items-center gap-2 text-[14px] text-muted"
                      >
                        <Check size={14} className="text-accent" />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                >
                  Build one for your business
                  <ArrowUpRight size={15} />
                </a>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  Transcript simulated to show the shape of a call. Pilot calls
                  are recorded and reviewed with your team.
                </p>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
