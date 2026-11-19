import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

const PROMISES = [
  "Sounds like a person, not a script",
  "Trained on your pricing, policies and calendar",
  "Books the slot and writes the summary to your CRM",
];

export default function AgentBand() {
  return (
    <section id="agent" className="scroll-mt-24 pb-16 md:pb-24">
      <div className="shell">
        <div className="grid items-center gap-12 rounded-[28px] bg-ink px-7 py-12 text-paper md:grid-cols-[1.05fr_0.95fr] md:px-14 md:py-16">
          <div>
            <p className="text-[13px] uppercase tracking-[0.14em] text-white/45">
              Flagship product
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] tracking-[-0.04em]">
              Meet Aria — an AI caller your customers actually like.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16.5px] leading-relaxed text-white/60">
              A custom voice agent that handles real conversations: interruptions,
              accents and mid-sentence changes. It answers, qualifies and books,
              then hands the summary to your team.
            </p>

            <ul className="mt-7 space-y-3">
              {PROMISES.map((promise) => (
                <li key={promise} className="flex items-start gap-3 text-[15.5px] text-white/75">
                  <Check size={16} className="mt-0.5 shrink-0 text-[var(--accent-soft)]" />
                  {promise}
                </li>
              ))}
            </ul>

            <Link
              href="/ai-calling-agent"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-[15px] text-ink transition-colors duration-300 hover:bg-white"
            >
              Explore the AI calling agent
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6 md:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[var(--accent-soft)]">
                  <LogoMark size={17} />
                </span>
                <div>
                  <p className="text-[15px] text-paper">Aria</p>
                  <p className="text-[13px] text-white/45">Inbound · new enquiry</p>
                </div>
              </div>
              <span className="text-[13px] tabular-nums text-white/35">02:14</span>
            </div>

            <div className="mt-6 space-y-3">
              <p className="max-w-[34ch] rounded-2xl rounded-tl-md bg-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-white/85">
                “Are you replacing a receptionist, or adding after-hours cover?”
              </p>
              <p className="ml-auto max-w-[28ch] rounded-2xl rounded-tr-md bg-paper px-4 py-3 text-[15px] leading-relaxed text-ink">
                “After hours mostly. We miss calls after seven.”
              </p>
              <p className="max-w-[34ch] rounded-2xl rounded-tl-md bg-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-white/85">
                “Booked for Thursday at 4:30. The invite is on its way.”
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[13.5px]">
              <span className="text-white/40">Outcome</span>
              <span className="text-white/80">Demo booked · CRM synced</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
