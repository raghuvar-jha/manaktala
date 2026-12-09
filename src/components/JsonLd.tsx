/** Renders schema.org entities as one JSON-LD graph. */
export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops database text from closing the script tag.
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
