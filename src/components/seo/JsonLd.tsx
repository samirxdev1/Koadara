/**
 * Renders a JSON-LD document. Kept as a tiny server component so every page
 * can compose its own schema graph without repeating the script boilerplate.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Schema is generated from trusted, static config — never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
