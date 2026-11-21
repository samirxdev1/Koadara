import Button from "@/components/ui/Button";
import { ArrowDown, Check, WhatsApp } from "@/components/ui/icons";
import { whatsappHref } from "@/constants/site";

const PROMISES = [
  "Live in about three weeks",
  "Trained on your prices and policies",
  "You own the prompts, recordings and code",
];

const CALL_LOG = [
  { time: "09:14", intent: "New enquiry", result: "Booked · 16:30" },
  { time: "09:41", intent: "Reschedule", result: "Moved · Thu 09:40" },
  { time: "10:03", intent: "Order #4821", result: "Courier trace raised" },
];

export default function AgentHero() {
  return (
    <section className="border-b border-line">
      <div className="shell grid gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="label">Kodeara calling agent</p>
          <h1 className="h1 mt-5 max-w-[20ch]">
            Your phone, answered when you cannot pick up.
          </h1>
          <p className="body-lg mt-6 max-w-[52ch] text-muted">
            An AI caller that answers in Hindi or English, asks the questions you
            would ask, books the slot and sends the summary to your WhatsApp.
            Built around how your business actually talks to people.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              href={whatsappHref(
                "Hi Kodeara, I want to know more about the AI calling agent."
              )}
              external
            >
              <WhatsApp size={18} />
              Ask about the agent
            </Button>
            <Button href="#demo" variant="secondary">
              See a sample call
              <ArrowDown size={17} />
            </Button>
          </div>

          <ul className="mt-9 space-y-2.5 border-t border-line pt-6">
            {PROMISES.map((item) => (
              <li key={item} className="body-sm flex items-start gap-2.5 text-muted">
                <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <p className="text-[15px] font-medium">Today, this morning</p>
              <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-muted">
                Call log
              </span>
            </div>

            <ul className="divide-y divide-line">
              {CALL_LOG.map((call) => (
                <li key={call.time} className="flex items-center gap-4 px-5 py-4">
                  <span className="w-10 shrink-0 text-[13px] tabular-nums text-muted">
                    {call.time}
                  </span>
                  <span className="flex-1 text-[15px]">{call.intent}</span>
                  <span className="text-right text-[14px] text-muted">
                    {call.result}
                  </span>
                </li>
              ))}
            </ul>

            <p className="border-t border-line bg-surface-2 px-5 py-4 text-[14px] leading-relaxed text-muted">
              Every call ends with a written summary in your inbox and a record
              in your CRM. Nothing to listen back to unless you want to.
            </p>
          </div>

          <p className="mt-3 text-[13px] text-muted">
            Sample log. Real calls are logged with the number and a link to the
            recording.
          </p>
        </div>
      </div>
    </section>
  );
}
