import { Check, Whatsapp } from "@/components/icons";
import { site } from "@/config/site";

/**
 * Code-built WhatsApp chat preview. Illustrative sample conversation — it shows
 * the kind of message flow the product sends, not a real customer's history.
 */
export default function WhatsAppMockup() {
  const messages: { from: "in" | "out"; body: string; time: string }[] = [
    { from: "in", body: "Hi, is my order on the way?", time: "10:41" },
    {
      from: "out",
      body: "Good morning. Order #4821 left our warehouse at 8:10 and is out for delivery today.",
      time: "10:41",
    },
    {
      from: "out",
      body: "You'll get a message when the rider is 10 minutes away. Reply RESCHEDULE to move it to tomorrow.",
      time: "10:42",
    },
    { from: "in", body: "Perfect, thanks.", time: "10:44" },
    {
      from: "out",
      body: "Any time. We'll follow up once it's delivered.",
      time: "10:44",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[22px] border border-border bg-surface shadow-[var(--shadow-card)]">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-border bg-bg px-4 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-text text-[13px] font-semibold text-bg">
          K
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[13px] font-medium text-text">{site.name}</p>
          <p className="mono flex items-center gap-1.5 text-[10px]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            Replies instantly
          </p>
        </div>
        <Whatsapp size={17} className="ml-auto text-muted" />
      </div>

      {/* thread */}
      <div className="space-y-2.5 bg-bg px-3.5 py-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.from === "out" ? "justify-end" : "justify-start"}`}
          >
            <p
              className={`max-w-[82%] rounded-[14px] px-3 py-2 text-[12px] leading-snug ${
                message.from === "out"
                  ? "rounded-br-[4px] bg-text text-bg"
                  : "rounded-bl-[4px] border border-border bg-surface text-text"
              }`}
            >
              {message.body}
              <span
                className={`mt-1 flex items-center justify-end gap-1 text-[9px] ${
                  message.from === "out" ? "text-bg/60" : "text-muted"
                }`}
              >
                {message.time}
                {message.from === "out" ? <Check size={9} /> : null}
              </span>
            </p>
          </div>
        ))}

        {/* quick-reply template */}
        <div className="rounded-[14px] border border-border bg-surface p-3">
          <p className="mono mb-2">Quick reply</p>
          <div className="flex flex-wrap gap-1.5">
            {["Track order", "Reschedule", "Talk to a person"].map((reply) => (
              <span
                key={reply}
                className="rounded-full border border-border px-2.5 py-1 text-[11px] text-text"
              >
                {reply}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* input */}
      <div className="flex items-center gap-2 border-t border-border bg-surface px-3.5 py-3">
        <span className="flex-1 rounded-full border border-border px-3 py-1.5 text-[11px] text-muted">
          Message
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-text text-bg">
          <Whatsapp size={13} />
        </span>
      </div>
    </div>
  );
}
