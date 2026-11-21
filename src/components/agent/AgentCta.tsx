import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { Mail, WhatsApp } from "@/components/ui/icons";
import { SITE, whatsappHref } from "@/constants/site";

export default function AgentCta() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal>
          <div className="card grid gap-8 p-7 md:p-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label">Next step</p>
              <h2 className="h2 mt-4 max-w-[18ch]">
                Put a working agent on your next call.
              </h2>
              <p className="body mt-4 max-w-[48ch] text-muted">
                Send us your number and the hours you miss most calls. We will
                call it, send you the recording and tell you what a build would
                take.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <Button
                href={whatsappHref(
                  "Hi Kodeara, I would like a sample call from the AI agent."
                )}
                external
              >
                <WhatsApp size={18} />
                Request a sample call
              </Button>
              <Button href={`mailto:${SITE.email}`} variant="secondary">
                <Mail size={17} />
                {SITE.email}
              </Button>
              <p className="body-sm text-muted">
                Replies within a working day, usually sooner.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
