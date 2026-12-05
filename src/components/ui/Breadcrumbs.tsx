import Link from "next/link";
import { ChevronRight } from "@/components/icons";

/**
 * Visible breadcrumb trail. The matching BreadcrumbList JSON-LD is emitted by
 * the page itself, so this component stays presentational.
 */
export default function Breadcrumbs({
  items,
}: {
  /** Ordered from the site root; the last item is the current page. */
  items: { name: string; href: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {isLast ? (
                <span aria-current="page" className="label text-text">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    href={item.href}
                    className="label text-muted transition-colors hover:text-text"
                  >
                    {item.name}
                  </Link>
                  <ChevronRight size={12} className="text-muted/60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
