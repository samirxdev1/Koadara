import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TeamGrid from "@/components/team/TeamGrid";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The three people behind Kodeara — senior builders and designers shipping AI products and software.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <main id="top" className="overflow-x-clip">
      <section className="relative overflow-hidden pt-[68px] md:pt-[76px]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] grid-lines"
          aria-hidden="true"
        />
        <div className="shell relative pt-14 md:pt-20">
          <div className="grid grid-cols-12 items-end gap-8 border-b border-line pb-10 md:pb-14">
            <div className="col-span-12 lg:col-span-7">
              <div className="eyebrow flex items-center gap-2.5">
                <span>Studio</span>
                <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                <span>Team</span>
              </div>
              <h1 className="display-1 mt-6">
                <span className="block">Small team.</span>
                <span className="block text-[var(--muted)]">Senior work.</span>
              </h1>
            </div>
            <div className="col-span-12 flex flex-col gap-6 lg:col-span-5 lg:items-end">
              <p className="lede max-w-[36ch] lg:text-right">
                The people in your kickoff are the people writing the code.
                Three of us, deliberately — that&apos;s how the work stays
                honest.
              </p>
              <Link href="/#contact" className="btn btn-primary">
                Work with us
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden border-b border-line py-6 sm:grid-cols-4">
            {[
              { k: "Team", v: "3 people" },
              { k: "Languages", v: "EN · HI · GU" },
              { k: "Products shipped", v: "40+" },
              { k: "Response", v: "Within 1 business day" },
            ].map((stat) => (
              <div key={stat.k} className="py-2 sm:px-1">
                <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">
                  {stat.k}
                </dt>
                <dd className="mt-1.5 text-[16px] tracking-[-0.02em]">
                  {stat.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="pt-8 md:pt-10" />

      <TeamGrid />
      <Footer />
    </main>
  );
}
