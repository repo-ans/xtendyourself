import type { ReactNode } from "react";
import Image from "next/image";

type BlogArticleProps = {
  title: string;
  author: string;
  date: string;
  image: string;
  imageAlt: string;
  // Supabase/CMS post HTML is pre-sanitized rich content (headings, lists,
  // tables, etc.) and needs the .blog-article typographic styles; static
  // posts render plain <p> tags via `space-y-4` and keep their existing look.
  isCmsPost?: boolean;
  banner?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

export default function BlogArticle({
  title,
  author,
  date,
  image,
  imageAlt,
  isCmsPost = false,
  banner,
  children,
  footer,
}: BlogArticleProps) {
  return (
    <article>
      {banner}
      <h1 className="text-2xl font-bold text-ink/80 sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sm text-ink/75">
        by {author} | {date} | Uncategorized
      </p>

      <div className="relative mt-6 h-72 overflow-hidden rounded-md shadow-sm sm:h-96">
        <Image src={image} alt={imageAlt} fill className="object-cover" />
      </div>

      <div className={isCmsPost ? "blog-article mt-8" : "mt-8 space-y-4 text-ink/80"}>
        {children}
      </div>

      {footer}
    </article>
  );
}
