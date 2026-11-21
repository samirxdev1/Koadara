import Button from "@/components/ui/Button";
import { ArrowDown, WhatsApp } from "@/components/ui/icons";
import { whatsappHref } from "@/constants/site";

const PROOF = [
  "Replies within a working day",
  "Fixed quote before we start",
  "Hindi, Gujarati, English",
];

export default function Hero() {
  return (
    <section className="border-b border-line">
      <div className="shell grid gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="label">Websites · WhatsApp · AI calling</p>

          <h1 className="h1 mt-5 max-w-[24ch]">
            Websites and AI calling agents for Indian businesses.
          </h1>

          <p className="body-lg mt-6 max-w-[52ch] text-muted">
            Kodeara is a small studio in Godhra, Gujarat. You tell us what is
            slowing you down on WhatsApp; we build the site, the WhatsApp flow or
            the caller that fixes it — and hand it over running.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={whatsappHref()} external>
              <WhatsApp size={18} />
              Chat on WhatsApp
            </Button>
            <Button href="#process" variant="secondary">
              See how we work
              <ArrowDown size={17} />
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6">
            {PROOF.map((item) => (
              <li key={item} className="body-sm text-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <figure className="card overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <WhatsApp size={18} />
                </span>
                <div>
                  <p className="text-[15px] font-medium leading-tight">
                    Kodeara enquiries
                  </p>
                  <p className="text-[13px] text-muted">Typically replies in a day</p>
                </div>
              </div>
              <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-muted">
                WhatsApp
              </span>
            </div>

            <div className="space-y-3 px-5 py-6">
              <div className="max-w-[90%] rounded-lg rounded-tl-sm bg-surface-2 px-4 py-3">
                <p className="body-sm text-ink">
                  Hi, we run a restaurant. We need a website with the menu, and
                  orders coming to WhatsApp.
                </p>
              </div>
              <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-sm bg-ink px-4 py-3">
                <p className="body-sm text-paper">
                  Easy. Do you want online payment, or should orders just arrive
                  as a message you confirm?
                </p>
              </div>
              <div className="max-w-[90%] rounded-lg rounded-tl-sm bg-surface-2 px-4 py-3">
                <p className="body-sm text-ink">
                  Just the message. We confirm on WhatsApp and deliver.
                </p>
              </div>
              <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-sm bg-ink px-4 py-3">
                <p className="body-sm text-paper">
                  Then it is a menu site plus a WhatsApp order flow. I will send a
                  one-page scope and price today.
                </p>
              </div>
            </div>

            <figcaption className="border-t border-line px-5 py-3 text-[13px] text-muted">
              How most projects start — no form, no discovery call.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
