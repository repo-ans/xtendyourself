import { cacheLife } from "next/cache";
import { API_BASE_URL } from "./config";
import { SUPABASE_SITE_KEY } from "./site";
import { getSupabasePublicClient } from "./supabase/publicClient";
import { sanitizeBlogHtml } from "./sanitize";
import type { BlogPostRow } from "./supabase/types";

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt?: string;
  // Static posts render `paragraphs` as plain <p> tags. Supabase posts render
  // pre-sanitized `html` instead (it already contains its own <h1>).
  paragraphs?: string[];
  html?: string;
  metaTitle?: string;
  metaDescription?: string;
};

// --- Backend-ready data access -------------------------------------------
// Swap to a real API by setting NEXT_PUBLIC_API_BASE_URL (see src/lib/config.ts).
// No other code needs to change: these two functions are the only thing
// pages call, and they fall back to the static array above whenever the API
// isn't configured or a request fails.

async function fetchFromApi<T>(path: string): Promise<T | null> {
  if (!API_BASE_URL) return null;
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

// Drafts may have a published_at set in advance for a future scheduled
// publish date — always show created_at for those until they go live.
export function formatSupabasePostDate(row: Pick<BlogPostRow, "status" | "published_at" | "created_at">): string {
  const iso = row.status === "draft" ? row.created_at : row.published_at ?? row.created_at;
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

// The page renders its own <h1> title above the content, so the sanitized
// HTML's leading <h1> (the same title, written by the CMS) would otherwise
// show up a second time — drop just that first occurrence.
export function stripLeadingH1(html: string): string {
  return html.replace(/^\s*<h1>[\s\S]*?<\/h1>/i, "");
}

function mapSupabaseRowToBlogPost(row: BlogPostRow): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    date: formatSupabasePostDate(row),
    author: "xTend Yourself",
    excerpt: row.excerpt ?? row.meta_description ?? "",
    image: row.cover_image,
    imageAlt: row.cover_image_alt ?? row.title,
    html: stripLeadingH1(sanitizeBlogHtml(row.content)),
    metaTitle: row.meta_title ?? undefined,
    metaDescription: row.meta_description ?? undefined,
  };
}

// Published posts written by the n8n workflow into Supabase. Cached for 5
// minutes so new posts show up without a redeploy, but without hitting
// Supabase on every request. Returns [] whenever Supabase env vars aren't
// configured, same fallback philosophy as fetchFromApi above.
async function getPublishedSupabasePosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife({ revalidate: 300 });

  const supabase = getSupabasePublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("site", SUPABASE_SITE_KEY)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error || !data) return [];
  return (data as BlogPostRow[]).map(mapSupabaseRowToBlogPost);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const fromApi = await fetchFromApi<BlogPost[]>("/posts");
  if (fromApi) return fromApi;

  const supabasePosts = await getPublishedSupabasePosts();
  return supabasePosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const fromApi = await fetchFromApi<BlogPost>(`/posts/${slug}`);
  if (fromApi) return fromApi;

  const supabasePosts = await getPublishedSupabasePosts();
  return supabasePosts.find((p) => p.slug === slug);
}
