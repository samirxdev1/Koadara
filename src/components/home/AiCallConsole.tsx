import Waveform from "@/components/ui/Waveform";

/**
 * Hero visual — a live AI-call console, built entirely from markup + CSS.
 * Illustrative of the AI Calling Agent product; no invented metrics.
 */
const TRANSCRIPT = [
  { who: "Agent", at: "00:02", line: "Thanks for calling. How can I help today?" },
  {
    who: "Caller",
    at: "00:06",
    line: "I'd like to book a service visit for Thursday.",
    caller: true,
  },
  {
    who: "Agent",
    at: "00:11",
    line: "Thursday 4:00 pm is open — shall I confirm that?",
  },
  { who: "Caller", at: "00:16", line: "Yes, please.", caller: true },
  {
    who: "Agent",
    at: "00:18",
    line: "Booked. A confirmation goes out on WhatsApp right away.",
  },
];

export default function AiCallConsole() {
  return (
    <div className="card card-ink card-grain relative p-4 md:p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2">
          <span className="pulse-dot" aria-hidden="true" />
          <span className="label text-white/55">Inbound · live</span>
        </span>
        <span className="mono tabular-nums text-white/40">02:14</span>
      </div>

      <div className="mt-4 rounded-[12px] border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="mono text-white/45">Caller · +91 98•• •••••</span>
          <span className="chip">Gujarati → English</span>
        </div>
        <Waveform bars={44} className="mt-4 h-9 text-accent-soft/70" />
      </div>

      <ul className="mt-4 space-y-2.5">
        {TRANSCRIPT.map((entry) => (
          <li key={entry.at} className="flex items-start gap-3">
            <span className="mono mt-0.5 w-9 shrink-0 tabular-nums text-white/30">
              {entry.at}
            </span>
            <span className="min-w-0">
              <span
                className={
                  entry.caller
                    ? "label text-accent-soft"
                    : "label text-white/60"
                }
              >
                {entry.who}
              </span>
              <span className="mt-0.5 block text-[12.5px] leading-snug text-white/80">
                {entry.line}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-[10px] border border-white/10 p-3">
          <p className="label text-white/40">Intent</p>
          <p className="mt-1 text-[12.5px] text-white/85">Appointment booking</p>
        </div>
        <div className="rounded-[10px] border border-white/10 p-3">
          <p className="label text-white/40">Outcome</p>
          <p className="mt-1 text-[12.5px] text-white/85">Qualified · slot held</p>
        </div>
      </div>

      <p className="mono mt-3 flex items-center gap-2 text-white/35">
        <span className="h-1 w-1 rounded-full bg-accent-soft" aria-hidden="true" />
        Written to CRM · follow-up scheduled
      </p>
    </div>
  );
}
