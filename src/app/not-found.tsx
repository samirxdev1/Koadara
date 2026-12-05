import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import { LogoMark } from "@/components/ui/Logo";
import Blueprint from "@/components/ui/Blueprint";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden pt-[68px] md:pt-[76px]">
      <Blueprint className="h-full" fade={false} />
      <div className="shell relative py-16">
        <div className="grid grid-cols-12 items-end gap-8 md:gap-10">
          <div className="col-span-12 lg:col-span-8">
            <div className="flex items-center gap-3">
              <LogoMark size={18} className="text-accent" />
              <span className="label">404 · Page not found</span>
            </div>
            <h1 className="display-1 mt-6 max-w-[18ch]">
              This page never made it to production.
            </h1>
            <p className="lede mt-6 max-w-[46ch] text-[15px]">
              The link is broken or the page moved. Everything else is intact —
              start from the homepage, or look at the products we run ourselves.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/" className="btn btn-primary">
                <ArrowLeft size={15} />
                Back home
              </Link>
              <Link href="/products/ai-calling-agent" className="btn btn-ghost">
                Explore the AI calling agent
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
