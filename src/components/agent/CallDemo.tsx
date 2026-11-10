"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import Waveform from "@/components/ui/Waveform";
import { LogoMark } from "@/components/ui/Logo";

type Turn = { role: "agent" | "caller"; text: string };

type Scenario = {
  id: string;
  label: string;
  context: string;
  caller: string;
  duration: string;
  turns: Turn[];
  outcome: { label: string; value: string }[];
};

const SCENARIOS: Scenario[] = [
  {
    id: "sales",
    label: "Inbound sales",
    context: "New enquiry from the website form",
    caller: "+91 98•• •• 210",
    duration: "2:14",
    turns: [
      { role: "agent", text: "Kodeara Voice, this is Aria. Am I speaking with Rahul?" },
      { role: "caller", text: "Yes — I filled the form about the AI receptionist." },
      {
        role: "agent",
        text: "Thanks Rahul. Are you replacing a receptionist, or adding after-hours cover?",
      },
      { role: "caller", text: "After hours mostly. We miss calls after seven." },
      {
        role: "agent",
        text: "That's the usual case — we usually recover a third of those calls. Can I book 15 minutes with Samir?",
      },
      { role: "caller", text: "Tomorrow after four?" },
      {
        role: "agent",
        text: "Booked for 4:30 tomorrow. Invite and a short summary are on their way. Anything else?",
      },
      { role: "caller", text: "No, that's all. Thanks." },
    ],
    outcome: [
      { label: "Intent", value: "New business · voice agent" },
      { label: "Fit", value: "High · 20+ staff" },
      { label: "Urgency", value: "This month" },
      { label: "Next step", value: "Demo · Thu, 16:30" },
      { label: "CRM", value: "Lead + summary pushed" },
    ],
  },
  {
    id: "booking",
    label: "Appointment booking",
    context: "Rescheduling an existing appointment",
    caller: "+91 90•• •• 884",
    duration: "1:38",
    turns: [
      { role: "caller", text: "Hi, I need to move my appointment." },
      { role: "agent", text: "Of course. Can I take the phone number on the booking?" },
      { role: "caller", text: "90…884." },
      {
        role: "agent",
        text: "Found it — Tuesday at 10 with Dr. Mehta. What day works better for you?",
      },
      { role: "caller", text: "Thursday morning, if possible." },
      {
        role: "agent",
        text: "Thursday 9:40 is open. Shall I move it and send the confirmation?",
      },
      { role: "caller", text: "Yes please." },
      {
        role: "agent",
        text: "Moved. You'll get a WhatsApp confirmation in a moment.",
      },
    ],
    outcome: [
      { label: "Intent", value: "Reschedule appointment" },
      { label: "Caller", value: "Existing patient" },
      { label: "Urgency", value: "This week" },
      { label: "Next step", value: "Thu, 09:40 · confirmed" },
      { label: "CRM", value: "Calendar updated" },
    ],
  },
  {
    id: "support",
    label: "Support triage",
    context: "Delayed delivery on an existing order",
    caller: "+91 97•• •• 641",
    duration: "1:52",
    turns: [
      { role: "caller", text: "My order hasn't arrived and it's been a week." },
      { role: "agent", text: "Sorry about that. Can I get the order number?" },
      { role: "caller", text: "4821." },
      {
        role: "agent",
        text: "Thanks. It's with the courier, delayed by two days. I can raise a priority trace or refund the shipping.",
      },
      { role: "caller", text: "Raise the trace, and send updates on WhatsApp." },
      {
        role: "agent",
        text: "Done. Trace raised, WhatsApp updates on. A human follows up if it isn't moving by tomorrow.",
      },
      { role: "caller", text: "Perfect, thank you." },
    ],
    outcome: [
      { label: "Intent", value: "Delivery delay" },
      { label: "Order", value: "#4821" },
      { label: "Sentiment", value: "Recovered · 0.71" },
      { label: "Next step", value: "Priority trace raised" },
      { label: "CRM", value: "Ticket created · notified" },
    ],
  },
];

export default function CallDemo() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [visible, setVisible] = useState(2);
  const [playing, setPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const started = useRef(false);

  const scenario = SCENARIOS[scenarioIndex];
  const total = scenario.turns.length;
  const finished = visible >= total;
  const progress = useMemo(
    () => Math.round((Math.min(visible, total) / total) * 100),
    [visible, total]
  );

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(total);
      setPlaying(false);
    }
  }, [total]);

  // Start the simulation when the section scrolls into view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            setPlaying(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
    setPlaying(true);
  }

  function restart() {
    setVisible(2);
    setPlaying(true);
  }

  return (
    <section id="demo" ref={sectionRef} className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <div className="mb-8 flex flex-col gap-6 border-b border-line pb-7 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-8">
          <div>
            <div className="eyebrow flex items-center gap-2.5">
              <span>02</span>
              <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
              <span>Live simulation</span>
            </div>
            <h2 className="display-2 mt-4 max-w-[20ch]">
              Hear how a call actually goes.
            </h2>
          </div>
          <p className="lede max-w-sm md:text-right">
            Three real patterns we deploy. Play a scenario, watch the transcript
            and see what lands in your CRM.
          </p>
        </div>

        <div className="bento bento-ink grain overflow-hidden">
          <div className="grid lg:grid-cols-[1.35fr_1fr]">
            {/* transcript player */}
            <div className="flex flex-col justify-between border-b border-white/10 p-5 md:p-7 lg:border-b-0 lg:border-r">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {SCENARIOS.map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectScenario(i)}
                      aria-pressed={i === scenarioIndex}
                      className={`rounded-full border px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                        i === scenarioIndex
                          ? "border-transparent bg-paper text-ink"
                          : "border-white/12 text-white/50 hover:border-white/30 hover:text-white/80"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[var(--accent-soft)]">
                      <LogoMark size={15} />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[13px] text-paper">Aria</p>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/35">
                        {scenario.context}
                      </p>
                    </div>
                  </div>
                  <div className="hidden text-right sm:block">
                    <p className="font-mono text-[9.5px] tracking-[0.08em] text-white/40">
                      {scenario.caller}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">
                      {scenario.duration}
                    </p>
                  </div>
                </div>

                {/* live audio band */}
                <div className="mt-4 flex items-center gap-4 rounded-tile border border-white/10 bg-white/[0.03] px-4 py-3">
                  <Waveform
                    bars={44}
                    className="h-8 flex-1 text-[#c9beff]/70"
                  />
                  <span className="hidden shrink-0 font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/30 sm:block">
                    Live audio · EN + HI
                  </span>
                </div>

                {/* transcript */}
                <div
                  className="mt-3 flex min-h-[190px] flex-1 flex-col justify-end gap-2.5 md:min-h-[215px]"
                  aria-label="Simulated call transcript"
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
                        className={`line-enter flex ${isAgent ? "justify-start" : "justify-end"}`}
                      >
                        <div className="max-w-[88%]">
                          <p
                            className={`mb-1 font-mono text-[8.5px] uppercase tracking-[0.12em] ${
                              isAgent
                                ? "text-[#c9beff]/70"
                                : "text-white/30"
                            }`}
                          >
                            {isAgent ? "Aria · agent" : "Caller"}
                          </p>
                          <p
                            className={`rounded-2xl border px-3.5 py-2.5 text-[13px] leading-relaxed ${
                              isAgent
                                ? "rounded-tl-sm border-white/10 bg-white/[0.06] text-white/80"
                                : "rounded-tr-sm border-transparent bg-paper text-ink"
                            }`}
                          >
                            {turn.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  {!finished && playing ? (
                    <div className="flex items-center gap-2 pl-1 pt-1">
                      <Waveform
                        bars={5}
                        className="h-3 w-5 text-[#c9beff]/60"
                      />
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/30">
                        Aria is listening…
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* controls */}
              <div className="mt-5">
                <div className="h-px w-full overflow-hidden bg-white/10">
                  <div
                    className="h-px bg-[var(--accent-soft)] transition-[width] duration-700 ease-smooth"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-paper transition-colors hover:border-white/40"
                      aria-label={playing ? "Pause simulation" : "Play simulation"}
                    >
                      {playing ? <Pause size={13} /> : <Play size={13} />}
                    </button>
                    <button
                      type="button"
                      onClick={restart}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white/40 hover:text-paper"
                      aria-label="Restart simulation"
                    >
                      <RotateCcw size={13} />
                    </button>
                    <span className="ml-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/30">
                      {Math.min(visible, total)} / {total} turns
                    </span>
                  </div>
                  <span className="hidden font-mono text-[9px] uppercase tracking-[0.1em] text-white/25 sm:inline">
                    Simulated · no audio
                  </span>
                </div>
              </div>
            </div>

            {/* outcome panel */}
            <div className="flex flex-col justify-between gap-6 p-5 md:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/35">
                    Call outcome
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] transition-colors duration-500 ${
                      finished
                        ? "border-[#7fd39a]/30 bg-[#7fd39a]/10 text-[#7fd39a]"
                        : "border-white/12 text-white/30"
                    }`}
                  >
                    {finished ? <Check size={9} /> : <Sparkles size={9} />}
                    {finished ? "Resolved by AI" : "In progress"}
                  </span>
                </div>

                <div className="mt-5 divide-y divide-white/8">
                  {scenario.outcome.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-4 py-3"
                    >
                      <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">
                        {row.label}
                      </span>
                      <span className="max-w-[62%] text-right text-[12px] leading-snug text-white/75">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className={`mt-4 rounded-tile border border-white/10 bg-white/[0.03] p-4 transition-opacity duration-700 ${
                    finished ? "opacity-100" : "opacity-45"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/30">
                      Actions taken
                    </p>
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-[#c9beff]/70">
                      {finished ? "Done" : "Running"}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
                    {[
                      "Calendar invite sent",
                      "CRM record created",
                      "WhatsApp confirmation queued",
                    ].map((action) => (
                      <li
                        key={action}
                        className="flex items-center gap-2 text-[11px] text-white/55"
                      >
                        <Check size={10} className="text-[#7fd39a]" />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-tile border border-white/10 bg-white/[0.03] p-4">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/30">
                    Agent configuration
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-[11.5px] text-white/60">
                    <li className="flex justify-between gap-3">
                      <span className="text-white/30">Voice</span>
                      Aria v2 · warm, neutral
                    </li>
                    <li className="flex justify-between gap-3">
                      <span className="text-white/30">Languages</span>
                      English + Hindi
                    </li>
                    <li className="flex justify-between gap-3">
                      <span className="text-white/30">Knowledge</span>
                      Pricing, FAQ, calendar
                    </li>
                    <li className="flex justify-between gap-3">
                      <span className="text-white/30">Handoff</span>
                      Live transfer to team
                    </li>
                  </ul>
                </div>

                <a
                  href="/#contact"
                  className="group flex items-center justify-between rounded-tile border border-white/12 px-4 py-3 text-[12.5px] text-white/80 transition-colors hover:border-white/30 hover:text-white"
                >
                  Build one for your business
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <p className="font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.08em] text-white/20">
                  Transcript simulated for demonstration. Pilot calls are
                  recorded, reviewed and tuned with your team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
