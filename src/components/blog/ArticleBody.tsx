import type { PostBlock } from "@/content/posts";

/**
 * Server-rendered article body. Renders the typed content blocks from
 * `content/posts.ts` into semantic HTML — no client JS, so the full article is
 * in the initial response.
 */
export default function ArticleBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="max-w-[68ch]">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={index}
                className="display-3 mt-12 border-t border-border pt-8"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={index} className="mt-8 font-display text-[17px] tracking-[-0.02em]">
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={index} className="mt-6 space-y-2.5">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-[15px] leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={index}
                className="my-9 border-l-2 border-accent pl-6"
              >
                <p className="font-display text-[clamp(1.15rem,2vw,1.5rem)] leading-[1.35] tracking-[-0.03em] text-text">
                  {block.text}
                </p>
              </blockquote>
            );
          default:
            return (
              <p key={index} className="mt-5 text-[15px] leading-relaxed text-muted">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
