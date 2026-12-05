import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { ArrowUpRight } from "@/components/icons";
import { TEAM_MEMBERS } from "@/constants/team";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

export default function TeamTeaser() {
  return (
    <section id="team" className="section scroll-mt-24 border-t border-border">
      <div className="shell">
        <SectionHead
          index="05"
          label="Team"
          title="Small team, senior hands."
          description="You work with the people who build the thing — no layers, no handoffs, no account managers."
          action={
            <Link href="/team" className="link-line text-[13px] text-text">
              Meet the team
            </Link>
          }
        />

        <div className="grid grid-cols-12 gap-3 md:gap-4">
          <Reveal className="col-span-12 lg:col-span-4">
            <div className="card card-soft flex h-full flex-col justify-between gap-10 p-6 md:p-8">
              <p className="max-w-[30ch] font-display text-[clamp(1.15rem,1.8vw,1.5rem)] leading-[1.3] tracking-[-0.03em]">
                We are based in {site.city}, {site.region} and work remotely with
                clients across India and abroad.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Remote-first", "Direct access", "Weekly demos"].map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-8" delay={70}>
            <ul className="grid h-full grid-rows-3 gap-px overflow-hidden">
              {TEAM_MEMBERS.map((member) => (
                <li key={member.id}>
                  <div className="flex h-full items-center gap-5 border-b border-border py-5 last:border-b-0 sm:gap-7">
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border bg-soft sm:h-20 sm:w-20">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={`${member.name} — ${member.role} at ${site.name}`}
                          fill
                          sizes="80px"
                          className="object-cover object-[50%_30%] grayscale transition-all duration-700 ease-smooth hover:grayscale-0"
                        />
                      ) : (
                        <span className="grid-dots absolute inset-0" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-display text-[18px] tracking-[-0.02em]">
                          {member.name}
                        </span>
                        <span className="label">{member.role}</span>
                      </span>
                      <span className="mt-1.5 block max-w-[54ch] text-[13px] leading-relaxed text-muted">
                        {member.note}
                      </span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-6">
          <Link
            href="/team"
            className="group inline-flex items-center gap-3 text-[13px] text-text"
          >
            <span className="link-line">See the full team</span>
            <span className="arrow-chip !h-8 !w-8">
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
