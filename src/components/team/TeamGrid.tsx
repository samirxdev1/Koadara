import Link from "next/link";
import { site } from "@/config/site";
import { ArrowUpRight } from "@/components/icons";
import { TEAM_MEMBERS } from "@/constants/team";
import MemberCard from "@/components/team/MemberCard";
import { LogoMark } from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";

export default function TeamGrid() {
  return (
    <section className="pb-16 md:pb-24">
      <div className="shell">
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {TEAM_MEMBERS.map((member, index) => (
            <Reveal
              key={member.id}
              className="col-span-12 h-full lg:col-span-6"
              delay={index * 70}
            >
              <MemberCard member={member} index={index} priority={index === 0} />
            </Reveal>
          ))}

          {/* manifesto */}
          <Reveal className="col-span-12 lg:col-span-6">
            <div className="card card-ink card-grain card-lift flex h-full flex-col gap-8 p-6 md:p-8">
              <div className="flex items-center justify-between">
                <LogoMark size={18} className="text-accent-soft" />
                <span className="label text-white/40">How we work</span>
              </div>
              <div className="my-auto">
                <p className="max-w-[34ch] text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.3] tracking-[-0.03em] text-bg">
                  Three people, one shared codebase, and no account managers
                  between you and the work.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Senior only", "Async-first", "Weekly demos", "Direct access"].map(
                    (tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* join */}
          <Reveal className="col-span-12" delay={70}>
            <div className="card card-lift group flex h-full flex-col gap-7 p-6 md:flex-row md:items-end md:justify-between md:p-8">
              <div>
                <span className="label">Open roles · 01</span>
                <h2 className="display-3 mt-4">We hire rarely.</h2>
                <p className="mt-2 max-w-[52ch] text-[13px] leading-relaxed text-muted">
                  No openings listed — but send work, not a CV. We read
                  everything.
                </p>
              </div>
              <Link
                href="/contact"
                className="group/link inline-flex items-center gap-2 text-[13px] text-text"
              >
                <span className="link-line">{site.email}</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-500 ease-smooth group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
