import Link from "next/link";
import { PRODUCT_CONTENT } from "@/content/products";
import { PRODUCTS } from "@/config/site";
import { ArrowUpRight, Check } from "@/components/icons";
import AiCallConsole from "@/components/home/AiCallConsole";
import WhatsAppMockup from "@/components/product/WhatsAppMockup";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

function Connector({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
      <span className="mono">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </div>
  );
}

export default function Products() {
  const calling = PRODUCT_CONTENT["ai-calling-agent"];
  const whatsapp = PRODUCT_CONTENT["whatsapp-automation"];

  return (
    <section id="products" className="section scroll-mt-24 border-t border-border">
      <div className="shell">
        <SectionHead
          index="02"
          label="Products"
          title="Two products we build, run and maintain ourselves."
          description="Not client work — our own software, live in production. You can buy it as a product or have it adapted to your workflow."
          action={
            <Link href="/products" className="link-line text-[13px] text-text">
              All products
            </Link>
          }
        />

        <div className="space-y-4">
          {/* ── AI Calling Agent ── */}
          <Reveal>
            <article className="card overflow-hidden">
              <div className="grid gap-10 p-6 md:p-9 lg:grid-cols-2 lg:items-center lg:gap-14">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="mono">Product 01</span>
                    <span className="chip">SaaS</span>
                  </div>
                  <h3 className="display-3 mt-5">{calling.name}</h3>
                  <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-muted">
                    {calling.intro}
                  </p>

                  <ul className="mt-7 space-y-2.5">
                    {calling.features.slice(0, 4).map((feature) => (
                      <li key={feature.title} className="flex gap-3 text-[13.5px]">
                        <Check size={15} className="mt-0.5 text-accent" />
                        <span className="text-text">
                          <span className="font-medium">{feature.title}.</span>{" "}
                          <span className="text-muted">{feature.body}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-1.5">
                    {calling.useCases.slice(0, 3).map((useCase) => (
                      <span key={useCase.title} className="chip">
                        {useCase.title}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/products/${calling.slug}`}
                    className="btn btn-primary mt-8"
                  >
                    See the AI Calling Agent
                    <ArrowUpRight size={15} />
                  </Link>
                </div>

                <div data-parallax className="lg:pl-4">
                  <AiCallConsole />
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal>
            <Connector label="Also runs on WhatsApp" />
          </Reveal>

          {/* ── WhatsApp Automation ── */}
          <Reveal>
            <article className="card overflow-hidden">
              <div className="grid gap-10 p-6 md:p-9 lg:grid-cols-2 lg:items-center lg:gap-14">
                <div className="lg:order-2">
                  <div className="flex items-center gap-3">
                    <span className="mono">Product 02</span>
                    <span className="chip">SaaS</span>
                  </div>
                  <h3 className="display-3 mt-5">{whatsapp.name}</h3>
                  <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-muted">
                    {whatsapp.intro}
                  </p>

                  <ul className="mt-7 space-y-2.5">
                    {whatsapp.features.slice(0, 4).map((feature) => (
                      <li key={feature.title} className="flex gap-3 text-[13.5px]">
                        <Check size={15} className="mt-0.5 text-accent" />
                        <span className="text-text">
                          <span className="font-medium">{feature.title}.</span>{" "}
                          <span className="text-muted">{feature.body}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-1.5">
                    {whatsapp.useCases.slice(0, 3).map((useCase) => (
                      <span key={useCase.title} className="chip">
                        {useCase.title}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/products/${whatsapp.slug}`}
                    className="btn btn-primary mt-8"
                  >
                    See WhatsApp Automation
                    <ArrowUpRight size={15} />
                  </Link>
                </div>

                <div data-parallax className="bg-soft/60 rounded-[16px] p-6 lg:order-1">
                  <WhatsAppMockup />
                  <p className="mono mt-4 text-center">
                    Illustrative preview · not a customer conversation
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* catalogue strip */}
        <Reveal className="mt-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6">
            <span className="label">Catalogue</span>
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={product.href}
                className="link-line text-[13px] text-text"
              >
                {product.name}
              </Link>
            ))}
            <Link href="/services/ai-automation" className="link-line text-[13px] text-text">
              Custom AI automation
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
