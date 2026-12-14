import crypto from "node:crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { formatSupabasePostDate, stripLeadingH1 } from "@/lib/blog";
import { sanitizeBlogHtml } from "@/lib/sanitize";
import { SUPABASE_SITE_KEY } from "@/lib/site";
import { getSupabaseServiceClient } from "@/lib/supabase/serviceClient";
import type { BlogPostRow } from "@/lib/supabase/types";

// Never indexed — this is a private preview link, not a real post URL.
export const metadata: Metadata = {
  title: "Draft Preview | xTend Yourself",
  robots: { index: false, follow: false },
};

// This route reads the token and fetches the row fresh on every request —
// it must never be cached, so it can't produce a static shell. Opts out of
// Cache Components' static-shell requirement instead of faking one.
export const instant = false;

// Constant-time token compare. Buffers of different length would otherwise
// throw inside crypto.timingSafeEqual, so a length mismatch is treated as a
// non-match instead of an error.
function tokenMatches(received: string | undefined, expected: string): boolean {
  const a = Buffer.from(received ?? "");
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export default async function BlogPreviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { id } = await params;
  const { token } = await searchParams;

  const expectedToken = process.env.BLOG_PREVIEW_TOKEN;
  if (!expectedToken || !tokenMatches(token, expectedToken)) {
    notFound();
  }

  const supabase = getSupabaseServiceClient();
  if (!supabase) notFound();

  const { data: row, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .eq("site", SUPABASE_SITE_KEY)
    .maybeSingle<BlogPostRow>();

  if (error || !row) notFound();

  const html = stripLeadingH1(sanitizeBlogHtml(row.content));

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <BlogArticle
        title={row.title}
        author="xTend Yourself"
        date={formatSupabasePostDate(row)}
        image={row.cover_image}
        imageAlt={row.cover_image_alt ?? row.title}
        isCmsPost
        banner={
          row.status === "draft" ? (
            <div className="mb-6 rounded-md border border-orange bg-orange/10 px-4 py-3 text-sm font-semibold text-orange">
              Draft preview — not published
            </div>
          ) : null
        }
      >
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </BlogArticle>
    </section>
  );
}
