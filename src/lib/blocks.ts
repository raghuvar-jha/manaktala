/**
 * The small subset of markdown that service copy uses: paragraphs separated by
 * blank lines, and "- " lists. Anything else is plain text, never HTML.
 */
export type Block =
  { type: "p"; text: string } | { type: "ul"; items: string[] };

export function toBlocks(markdown: string): Block[] {
  return markdown
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const lines = chunk.split("\n").map((line) => line.trim());
      return lines.every((line) => /^[-*] /.test(line))
        ? { type: "ul", items: lines.map((line) => line.slice(2).trim()) }
        : { type: "p", text: lines.join(" ") };
    });
}
