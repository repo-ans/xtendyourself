import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import BlogArticle from "@/components/BlogArticle";
import BlogPostLayout from "@/components/BlogPostLayout";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { blogPostingSchema } from "@/lib/structured-data";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

// Without this, a never-before-seen single-segment URL (a typo or an old
// bookmark) would get served the generic App Shell with a 200 status and
// the homepage's metadata on its first visit — a Partial Prerendering
// fallback behavior — before Next.js finishes resolving it to a real 404
// in the background. 'navigation' makes the first request for an unlisted
// slug wait for the real result (including notFound()) instead of racing
// ahead with a premature 200.
export const ensureStatic = "navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "xTend Yourself" };
  return buildMetadata({
    title: post.metaTitle ?? `${post.title} | xTend Yourself Beauty Blog`,
    description: post.metaDescription ?? post.excerpt,
    path: `/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getBlogPostBySlug(slug), getBlogPosts()]);
  if (!post) notFound();

  const schema = blogPostingSchema({
    title: post.title,
    description: post.excerpt,
    path: `/${post.slug}`,
    datePublished: new Date(post.date).toISOString(),
    author: post.author,
    image: post.image,
  });

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Beauty Blog", path: "/about/beauty-blog" },
          { name: post.title, path: `/${post.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BlogPostLayout posts={posts}>
        <BlogArticle
          title={post.title}
          author={post.author}
          date={post.date}
          image={post.image}
          imageAlt={post.imageAlt ?? post.title}
          isCmsPost={Boolean(post.html)}
          footer={
            <Link href="/about/beauty-blog" className="mt-8 inline-block text-sm font-semibold text-orange hover:underline">
              &larr; Back to Beauty Blog
            </Link>
          }
        >
          {post.html ? (
            <div dangerouslySetInnerHTML={{ __html: post.html }} />
          ) : (
            post.paragraphs?.map((p, i) => <p key={i}>{p}</p>)
          )}
        </BlogArticle>
      </BlogPostLayout>
    </>
  );
}
