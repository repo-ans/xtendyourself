import type { ReactNode } from "react";
import Link from "next/link";
import BlogSearch from "@/components/BlogSearch";
import type { BlogPost } from "@/lib/blog";

export default function BlogPostLayout({ posts, children }: { posts: BlogPost[]; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-12 md:grid-cols-[1fr_280px]">
        {children}

        <aside className="space-y-8 text-sm">
          <div>
            <h2 className="mb-3 font-bold text-ink/80 uppercase">Search</h2>
            <BlogSearch posts={posts} />
          </div>

          <div>
            <h2 className="font-bold text-ink/80 uppercase">Recent Posts</h2>
            <ul className="mt-3 space-y-2 text-teal-dark">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="hover:underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-ink/80 uppercase">Archives</h2>
            <ul className="mt-3 space-y-2 text-teal-dark">
              <li>July 2020</li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-ink/80 uppercase">Categories</h2>
            <ul className="mt-3 space-y-2 text-teal-dark">
              <li>Uncategorized</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
