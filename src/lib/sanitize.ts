import sanitizeHtml from "sanitize-html";

const ALLOWED_TAGS = [
  "h1",
  "h2",
  "h3",
  "p",
  "ul",
  "ol",
  "li",
  "a",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "strong",
  "em",
];

// Used for AI-generated blog post HTML coming from Supabase (n8n workflow).
// Only a small, known-safe tag set survives; links are restricted to
// http/https/tel/sms and relative paths (protocol-relative `//` is blocked).
export function sanitizeBlogHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: { a: ["href"] },
    allowedSchemes: ["http", "https", "tel", "sms"],
    allowProtocolRelative: false,
  });
}
