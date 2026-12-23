import { SITE, siteInfo } from "./site";

// JSON-LD builders. Each returns a plain object — render with
// <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(...) }} />.
// Address supplied directly by the client. No posted hours or geo-coordinates
// were ever found on the live site — JSON-LD omits openingHours/geo until the
// client supplies them, rather than inventing them.

export function hairSalonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    priceRange: "$$",
    areaServed: SITE.serviceAreas.map((name) => ({ "@type": "City", name })),
    image: `${SITE.url}/images/xtend-yourself-logo-glow-teal.png`,
    address: {
      "@type": "PostalAddress",
      ...(SITE.showStreetAddress ? { streetAddress: SITE.address.street } : {}),
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    sameAs: [siteInfo.facebook, siteInfo.instagram],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url: `${SITE.url}${path}`,
    provider: {
      "@type": "HairSalon",
      name: SITE.name,
      telephone: SITE.phone,
      url: SITE.url,
    },
    areaServed: `${SITE.city}, ${SITE.region}`,
  };
}

export function blogPostingSchema({
  title,
  description,
  path,
  datePublished,
  author,
  image,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  author: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: `${SITE.url}${path}`,
    datePublished,
    author: { "@type": "Person", name: author },
    publisher: { "@type": "Organization", name: SITE.name },
    // Static posts pass a relative /images/... path; Supabase posts pass an
    // already-absolute cover_image URL — don't double-prefix the latter.
    image: /^https?:\/\//.test(image) ? image : `${SITE.url}${image}`,
    mainEntityOfPage: `${SITE.url}${path}`,
  };
}

// Builds the HairSalon entity with its reviews/aggregateRating attached, for
// the testimonials page only (so aggregateRating isn't duplicated site-wide).
// Every review on that page displays 5 stars, so ratingValue 5 here matches
// what's actually shown — nothing invented.
export function hairSalonReviewSchema(reviews: { headline: string; body: string; name?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: SITE.name,
    url: SITE.url,
    image: `${SITE.url}/images/xtend-yourself-logo-glow-teal.png`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: reviews.length,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      name: r.headline,
      reviewBody: r.body,
      author: { "@type": "Person", name: r.name ?? "Verified Client" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    })),
  };
}
