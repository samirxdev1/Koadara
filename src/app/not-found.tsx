import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Footer from "@/components/layout/Footer";
import { LogoMark } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="overflow-x-clip">
      <section className="relative flex min-h-[78vh] items-center overflow-hidden pt-[68px] md:pt-[76px]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] grid-lines"
          aria-hidden="true"
        />
        <div className="shell relative py-16">
          <div className="bento grain flex flex-col justify-between gap-10 p-7 md:p-12">
            <div className="flex items-center justify-between">
              <LogoMark size={20} className="text-accent" />
              <span className="mono-meta text-[9.5px] uppercase tracking-[0.14em]">
                404 · Page not found
              </span>
            </div>
            <div>
              <h1 className="display-1 max-w-[18ch]">
                This page never made it to production.
              </h1>
              <p className="lede mt-5 max-w-[42ch]">
                The link is broken or the page moved. The rest of the site is
                intact — start from the homepage or look at the AI calling
                agent.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 border-t border-line pt-6">
              <Link href="/" className="btn btn-primary">
                <ArrowLeft size={14} />
                Back home
              </Link>
              <Link href="/ai-calling-agent" className="btn btn-ghost">
                Explore the agent
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
