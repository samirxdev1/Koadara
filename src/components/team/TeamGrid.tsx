import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TEAM_MEMBERS, type TeamMember } from "@/constants/team";
import Reveal from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function GithubIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.3-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a10.9 10.9 0 0 1 5.8 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.83v1.71h.05c.53-.95 1.83-1.96 3.77-1.96 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.6c0-1.33-.03-3.05-1.9-3.05-1.9 0-2.19 1.45-2.19 2.96V21h-4V9Z" />
    </svg>
  );
}

function InstagramIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SocialLinks({ member }: { member: TeamMember }) {
  const links = member.links;
  if (!links) return null;

  const items = [
    { href: links.linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
    { href: links.github, label: "GitHub", icon: <GithubIcon /> },
    { href: links.instagram, label: "Instagram", icon: <InstagramIcon /> },
  ].filter((item) => Boolean(item.href));

  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5">
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href as string}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on ${item.label}`}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-ink hover:text-ink"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}

function MemberCard({
  member,
  className,
  priority = false,
  featured = false,
}: {
  member: TeamMember;
  className?: string;
  priority?: boolean;
  featured?: boolean;
}) {
  const image = member.image ? (
    <>
      <Image
        src={member.image}
        alt={`${member.name} — ${member.role} at Kodeara`}
        fill
        priority={priority}
        sizes={
          featured
            ? "(min-width: 1024px) 26vw, (min-width: 640px) 50vw, 100vw"
            : "(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
        }
        className="object-cover object-[50%_32%] grayscale transition-all duration-[900ms] ease-smooth group-hover:scale-[1.03] group-hover:grayscale-0"
      />
      <div
        className={`pointer-events-none absolute inset-0 ${
          featured
            ? "bg-gradient-to-t from-ink/20 via-transparent to-transparent"
            : "bg-gradient-to-t from-ink/30 via-transparent to-transparent"
        }`}
        aria-hidden="true"
      />
    </>
  ) : (
    <div className="dot-field absolute inset-0 flex items-center justify-center">
      <div className="text-center">
        <p className="text-[clamp(3rem,6vw,4.5rem)] leading-none tracking-[-0.06em] text-ink/15">
          {initials(member.name)}
        </p>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          Portrait pending
        </p>
      </div>
    </div>
  );

  if (featured) {
    return (
      <article
        className={`bento bento-lift group grid h-full grid-cols-1 overflow-hidden sm:grid-cols-[1.05fr_1fr] ${
          className ?? ""
        }`}
      >
        {/* 4:5 portrait frame — matches the source ratio, so no zoom crop */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2 sm:aspect-auto sm:h-full sm:min-h-[440px]">
          {image}
          <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/35 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
            Founder
          </span>
        </div>

        <div className="flex flex-col justify-between gap-7 border-t border-line bg-surface p-6 md:p-7 sm:border-l sm:border-t-0">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              {member.role}
            </p>
            <h3 className="mt-3 text-[clamp(1.4rem,2.1vw,1.9rem)] leading-[1.05] tracking-[-0.035em]">
              {member.name}
            </h3>
            <p className="mt-4 max-w-[32ch] text-[13px] leading-relaxed text-muted">
              Still writes the code and sits in every kickoff. Started Kodeara
              in 2023 after years of building on someone else&apos;s roadmap.
            </p>

            <figure className="mt-6 border-l border-line pl-3.5">
              <blockquote className="text-[13px] leading-relaxed text-ink/75">
                &ldquo;We ship the thing, not the deck. If it isn&apos;t running
                in production, it isn&apos;t done.&rdquo;
              </blockquote>
              <figcaption className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
                Samir · founder note
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <SocialLinks member={member} />
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              Vadodara · Since 2023
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`bento bento-lift group flex h-full flex-col overflow-hidden ${
        className ?? ""
      }`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2">
        {image}
      </div>

      <div className="flex flex-1 items-end justify-between gap-4 border-t border-line bg-surface p-5">
        <div>
          <h3 className="text-[16px] tracking-[-0.025em]">{member.name}</h3>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
            {member.role}
          </p>
        </div>
        <SocialLinks member={member} />
      </div>
    </article>
  );
}

export default function TeamGrid() {
  const [founder, ...rest] = TEAM_MEMBERS;

  return (
    <section className="pb-16 md:pb-24">
      <div className="shell">
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          <Reveal className="col-span-12 h-full lg:col-span-6">
            <MemberCard member={founder} priority featured />
          </Reveal>
          {TEAM_MEMBERS.length > 1 ? (
            <Reveal
              className="col-span-12 h-full sm:col-span-6 lg:col-span-3"
              delay={70}
            >
              <MemberCard member={rest[0]} />
            </Reveal>
          ) : null}
          {TEAM_MEMBERS.length > 2 ? (
            <Reveal
              className="col-span-12 h-full sm:col-span-6 lg:col-span-3"
              delay={140}
            >
              <MemberCard member={rest[1]} />
            </Reveal>
          ) : null}

            {/* manifesto */}
            <Reveal className="col-span-12 lg:col-span-8">
              <div className="bento bento-ink grain bento-lift flex h-full flex-col justify-between gap-8 p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <LogoMark size={18} className="text-[var(--accent-soft)]" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
                    How we work
                  </span>
                </div>
                <div>
                  <p className="max-w-[34ch] text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.3] tracking-[-0.03em] text-paper">
                    Three people, one shared codebase, and no account managers
                    between you and the work.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      "Senior only",
                      "Async-first",
                      "Weekly demos",
                      "Direct access",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-white/45"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* join */}
            <Reveal className="col-span-12 lg:col-span-4" delay={70}>
              <div className="bento bento-lift group flex h-full flex-col justify-between gap-8 p-6 md:p-7">
                <span className="mono-meta text-[9.5px] uppercase tracking-[0.14em]">
                  Open roles · 01
                </span>
                <div>
                  <h3 className="display-3">We hire rarely.</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    No openings listed — but send work, not a CV. We read
                    everything.
                  </p>
                </div>
                <Link
                  href="/#contact"
                  className="group/link inline-flex items-center gap-2 text-[13px] text-ink"
                >
                  <span className="link-line">hello@kodeara.in</span>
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
