import Image from "next/image";
import { site } from "@/config/site";
import { Github, Instagram, Linkedin } from "@/components/icons";
import type { TeamMember } from "@/constants/team";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function SocialLinks({ member }: { member: TeamMember }) {
  const links = member.links;
  if (!links) return null;

  const items = [
    { href: links.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: links.github, label: "GitHub", Icon: Github },
    { href: links.instagram, label: "Instagram", Icon: Instagram },
  ].filter((item) => Boolean(item.href));

  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5">
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href as string}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on ${label}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors duration-300 hover:border-text hover:text-text"
        >
          <Icon size={14} />
        </a>
      ))}
    </div>
  );
}

/**
 * Team card — the split portrait + details layout, migrated to the new token
 * system. The card style is kept from the previous site; only the palette,
 * type scale and icons changed.
 */
export default function MemberCard({
  member,
  index,
  className,
  priority = false,
}: {
  member: TeamMember;
  index: number;
  className?: string;
  priority?: boolean;
}) {
  const portrait = member.image ? (
    <>
      <Image
        src={member.image}
        alt={`${member.name} — ${member.role} at ${site.name}`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 26vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-[50%_32%] grayscale transition-all duration-[900ms] ease-smooth group-hover:scale-[1.03] group-hover:grayscale-0"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-text/25 via-transparent to-transparent"
        aria-hidden="true"
      />
    </>
  ) : (
    <div className="grid-dots absolute inset-0 flex items-center justify-center">
      <div className="text-center">
        <p className="text-[clamp(2.75rem,5vw,4rem)] leading-none tracking-[-0.06em] text-text/15">
          {initials(member.name)}
        </p>
        <p className="mono mt-2 uppercase">Portrait pending</p>
      </div>
    </div>
  );

  return (
    <article
      className={`card card-lift group grid h-full grid-cols-1 overflow-hidden sm:grid-cols-[1.02fr_1fr] ${
        className ?? ""
      }`}
    >
      {/* 4:5 portrait frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-soft sm:aspect-auto sm:h-full sm:min-h-[440px]">
        {portrait}
        <span
          className={`absolute left-4 top-4 rounded-full border px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] backdrop-blur-sm ${
            member.image
              ? "border-white/25 bg-text/40 text-white/80"
              : "border-border bg-surface/85 text-muted"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-col justify-between gap-7 border-t border-border bg-surface p-6 sm:border-l sm:border-t-0 md:p-7">
        <div>
          <p className="label">{member.role}</p>
          <h3 className="mt-3 text-[clamp(1.35rem,2vw,1.8rem)] leading-[1.05] tracking-[-0.035em]">
            {member.name}
          </h3>
          <p className="mt-4 max-w-[32ch] text-[13px] leading-relaxed text-muted">
            {member.note}
          </p>

          {member.focus?.length ? (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {member.focus.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          {member.quote ? (
            <figure className="mt-6 border-l border-border pl-3.5">
              <blockquote className="text-[13px] leading-relaxed text-text/75">
                &ldquo;{member.quote.text}&rdquo;
              </blockquote>
              <figcaption className="mono mt-2 uppercase">
                {member.quote.by}
              </figcaption>
            </figure>
          ) : null}
        </div>

        {member.links ? (
          <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4">
            <SocialLinks member={member} />
          </div>
        ) : null}
      </div>
    </article>
  );
}
