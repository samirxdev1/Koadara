import Image from "next/image";
import { Instagram, LinkedIn } from "@/components/ui/icons";
import { TEAM_MEMBERS } from "@/constants/team";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function TeamGrid() {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {TEAM_MEMBERS.map((member) => (
        <li key={member.id}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-ui border border-line bg-surface-2">
            {member.image ? (
              <Image
                src={member.image}
                alt={`Portrait of ${member.name}, ${member.role} at Kodeara`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-line-strong text-[15px] font-semibold text-muted">
                  {initials(member.name)}
                </span>
                <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-muted">
                  Photo to be added
                </span>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[17px] font-semibold leading-snug">
                {member.name}
              </h2>
              <p className="text-[14px] text-muted">{member.role}</p>
            </div>

            {member.links ? (
              <div className="flex items-center gap-1">
                {member.links.linkedin ? (
                  <a
                    href={member.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-ink"
                  >
                    <LinkedIn size={16} />
                  </a>
                ) : null}
                {member.links.instagram ? (
                  <a
                    href={member.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on Instagram`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-ink"
                  >
                    <Instagram size={16} />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
