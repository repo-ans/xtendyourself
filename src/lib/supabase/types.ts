// Row shape of the shared public.blog_posts table (one table, two sites —
// every query must filter on `site`).
export type BlogPostRow = {
  id: string;
  site: string;
  title: string;
  slug: string;
  content: string; // HTML, contains its own <h1>
  excerpt: string | null;
  meta_title: string | null;
  meta_description: string | null;
  keyword: string | null;
  cover_image: string; // public URL
  cover_image_alt: string | null;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
};
