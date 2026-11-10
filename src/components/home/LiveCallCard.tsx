"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Waveform from "@/components/ui/Waveform";
import { LogoMark } from "@/components/ui/Logo";

type Turn = { speaker: "agent" | "caller"; text: string };

const CONVERSATION: Turn[] = [
  { speaker: "agent", text: "Hi, this is Aria from Kodeara — is now a good time?" },
  { speaker: "caller", text: "Sure. I was looking at the AI receptionist." },
  {
    speaker: "agent",
    text: "Perfect. Are you handling inbound calls, or booking appointments?",
  },
  {
    speaker: "caller",
    text: "Mostly inbound. We miss a lot of calls after seven.",
  },
  {
    speaker: "agent",
    text: "I can cover those with your calendar and pricing. Thursday, 11am?",
  },
  { speaker: "caller", text: "Thursday at 11 works." },
  {
    speaker: "agent",
    text: "Booked. I'll send the invite and a summary to your team now.",
  },
];

function formatTime(total: number) {
  const m = Math.floor(total / 60)
    .toString()
    .padStart(2, "0");
  const s = (total % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function LiveCallCard() {
  const [step, setStep] = useState(1);
  const [seconds, setSeconds] = useState(38);
  const [qualified, setQualified] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const clock = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    timer.current = setInterval(() => {
      setStep((prev) => {
        if (prev >= CONVERSATION.length) {
          setQualified(false);
          return 2;
        }
        if (prev === CONVERSATION.length - 1) setQualified(true);
        return prev + 1;
      });
    }, 3200);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const windowStart = Math.max(0, step - 3);
  const visible = CONVERSATION.map((turn, index) => ({ ...turn, index })).filter(
    (turn) => turn.index >= windowStart && turn.index <= step
  );

  return (
    <div className="bento bento-ink grain flex h-full flex-col justify-between p-5 md:p-6">
      {/* status bar */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/65">
            Live call
          </span>
        </span>
        <span className="font-mono text-[10px] tracking-[0.1em] text-white/40">
          OUTBOUND · {formatTime(seconds)}
        </span>
      </div>

      {/* agent identity */}
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[var(--accent-soft)]">
            <LogoMark size={15} />
          </span>
          <div className="leading-tight">
            <p className="text-[13.5px] font-medium text-paper">Aria</p>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/40">
              Kodeara voice agent
            </p>
          </div>
        </div>
        <Waveform
          bars={14}
          className="h-6 w-[72px] text-[#c9beff]/70"
        />
      </div>

      {/* transcript */}
      <div className="mt-5 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/25">
        <span>Transcript</span>
        <span>Live · English</span>
      </div>
      <div className="mt-2 flex min-h-[180px] flex-col justify-end gap-2">
        {visible.map((turn) => {
          const isAgent = turn.speaker === "agent";
          return (
            <div
              key={turn.index}
              className={`line-enter flex ${isAgent ? "justify-start" : "justify-end"}`}
              style={{ animationDelay: "0ms" }}
            >
              <div
                className={`max-w-[92%] rounded-2xl border px-3 py-2 text-[12.5px] leading-snug ${
                  isAgent
                    ? "rounded-tl-sm border-white/10 bg-white/[0.07] text-white/85"
                    : "rounded-tr-sm border-transparent bg-paper/95 text-ink"
                }`}
              >
                {turn.text}
              </div>
            </div>
          );
        })}

        {qualified ? (
          <div className="line-enter mt-1 flex items-center justify-between rounded-xl border border-[#5b3fe4]/35 bg-[#5b3fe4]/12 px-3 py-2">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--accent-soft)]">
              Lead qualified · pushed to CRM
            </span>
            <span className="text-[var(--accent-soft)]">✓</span>
          </div>
        ) : null}
      </div>

      {/* scorecard */}
      <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
        {[
          { k: "Intent", v: "New service" },
          { k: "Caller", v: "Qualified" },
          { k: "Next step", v: "Demo booked" },
        ].map((item) => (
          <div key={item.k} className="bg-[#111315] px-2.5 py-2.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">
              {item.k}
            </p>
            <p className="mt-1 text-[11.5px] text-white/80">{item.v}</p>
          </div>
        ))}
      </div>

      <Link
        href="/ai-calling-agent"
        className="group mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-[12.5px] text-white/70 transition-colors hover:text-white"
      >
        Meet the AI calling agent
        <span className="arrow-chip !h-7 !w-7">
          <ArrowUpRight size={13} />
        </span>
      </Link>
    </div>
  );
}
