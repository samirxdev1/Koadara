import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const GROUPS = [
  {
    label: "CRM",
    items: ["HubSpot", "Salesforce", "Pipedrive", "Zoho", "Custom API"],
  },
  {
    label: "Calendar",
    items: ["Google Calendar", "Outlook", "Calendly", "Cal.com"],
  },
  {
    label: "Messaging",
    items: ["WhatsApp", "SMS", "Slack", "Email"],
  },
  {
    label: "Telephony",
    items: ["Twilio", "Exotel", "Plivo", "SIP trunk"],
  },
  {
    label: "Payments",
    items: ["Razorpay", "Stripe", "Payment links"],
  },
  {
    label: "Data",
    items: ["Postgres", "Supabase", "Sheets", "Notion"],
  },
];

export default function Integrations() {
  return (
    <section id="integrations" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHeading
          index="05"
          label="Integrations"
          title="It plugs into what you already run."
          description="No rip-and-replace. The agent reads and writes through the tools your team already uses every day."
          action={
            <Link href="/#contact" className="link-line text-[13px] text-ink">
              Need something custom?
            </Link>
          }
        />

        <Reveal>
          <div className="bento grid grid-cols-1 gap-px overflow-hidden bg-line sm:grid-cols-2 lg:grid-cols-3">
            {GROUPS.map((group) => (
              <div key={group.label} className="bg-surface p-6 md:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  {group.label}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-paper px-2.5 py-1 text-[11px] text-[#4f4f49] transition-colors hover:border-line-strong"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-tile border border-line bg-surface px-5 py-4">
          <p className="text-[13px] text-muted">
            Missing an integration? Most take one to two days to wire.
          </p>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
            Webhooks · REST · SIP · CRM SDKs
          </span>
        </Reveal>
      </div>
    </section>
  );
}
