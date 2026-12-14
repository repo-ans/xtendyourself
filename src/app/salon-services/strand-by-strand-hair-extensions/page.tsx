import SplitBanner from "@/components/SplitBanner";
import FAQAccordion from "@/components/FAQAccordion";
import PhotoGallery from "@/components/PhotoGallery";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, faqSchema } from "@/lib/structured-data";
import { CITY } from "@/lib/nav";

export const metadata = buildMetadata({
  title: `Strand by Strand Hair Extensions | ${CITY}, AZ | xTend Yourself`,
  description: `Fusion, micro link, shrink link, and strand by strand hair addition for thinning hair in ${CITY}, AZ — natural, undetectable results. Call or text for a consultation.`,
  path: "/salon-services/strand-by-strand-hair-extensions",
  image: "/images/Ashley-4-Cropped.jpg",
});

const schema = serviceSchema({
  name: "Strand by Strand Hair Extensions",
  description:
    "Strand by strand hair addition, fusion extensions, and micro/shrink link extensions for thinning hair and natural-looking fullness.",
  path: "/salon-services/strand-by-strand-hair-extensions",
});

const faqItems = [
  {
    question: "What are Strand by Strand Hair Extensions?",
    answer:
      "Strand by strand extensions are any extension technique whereby the extensions are applied in small bundles to small bundles of your own growing hair. These can be keratin fusion extensions, micro bead extensions, nano bead extensions, to name a few. These are also Chemo Girl Extensions.",
  },
  {
    question: "Who can Wear Them?",
    answer: "Call or text us and we're happy to walk you through whether this option is right for your hair type.",
  },
  {
    question: "How Long do They Last?",
    answer: "Longevity depends on the method chosen — ask us at your consultation for specifics.",
  },
  {
    question: "How are They Installed?",
    answer: "Installation method varies by hair type and goal. We'll explain the full process during your consultation.",
  },
  {
    question: "What Does it Cost?",
    answer: "Pricing depends on the method and amount of hair needed — contact us for a personalized quote.",
  },
];

const faq = faqSchema(faqItems);

const galleryImages = [
  { src: "/images/AVCalla-Ashley-7-400x516.jpg", alt: "Strand by strand hair extension result, natural blend" },
  { src: "/images/AVCalla-Mariah-5-400x516.jpg", alt: "Strand by strand hair extension result, fuller crown" },
  { src: "/images/AVCalla-Mariah-4-400x516.jpg", alt: "Strand by strand hair extension result, close-up blend" },
];

export default function StrandByStrandPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/salon-services" },
          { name: "Strand by Strand Hair Extensions", path: "/salon-services/strand-by-strand-hair-extensions" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <SplitBanner
        image="/images/Ashley-4-Cropped.jpg"
        alt="Strand by strand hair extensions"
        bgColor="#d3006d"
        imagePosition="top"
        priority
      >
        <h1 className="text-3xl font-bold sm:text-4xl">Strand by Strand Hair Extensions</h1>
        <p className="mt-4 text-white/95">
          With this extension technique, small strands of extension hair are attached one by one to small
          sections of your own hair by either weaving in, gluing, heat fusing, clamping with metal tubes,
          sewing, hand knotting, or using waxes and polymers. We use either pre-tipped strands or can custom
          blend/make them in the salon.
        </p>
      </SplitBanner>

      <section className="mx-auto max-w-5xl space-y-10 px-6 py-16 text-ink/80">
        <div>
          <h2 className="text-xl font-semibold text-teal-dark">XYS Hair Addition</h2>
          <p className="mt-1 text-sm font-semibold text-orange">Prices vary</p>
          <p className="mt-3">
            This is an AMAZING option for anyone with thinning areas or to repair a spot that was cut too
            short. This is an innovative strand-on-strand solution to make that thinning part fuller or to
            hide that balding crown without wigs, toppers or extensions. No glue. No beads. No bulk. No
            tightening is required and no removal is needed.
          </p>
          <p className="mt-3">
            This process adds 2, 4 or 6 strands to one growing strand of your own hair by using a hand-tying
            method that locks the new hairs into place. These will grow out with your existing hair and either
            shed off or be cut during a typical haircut. The result is undetectable to the naked eye and unfelt
            by the wearer. You can wash, style, comb, brush and enjoy activities just as you would with your
            own hair.
          </p>
          <p className="mt-3">
            The hair is a man-made fiber that withstands heat, is lighter in weight than human hair, and
            won&rsquo;t damage or fade like human hair. This hair cannot be colored or bleached. Pricing per
            session includes up to 600 strands of hair addition, wash, dry and style, and every other session
            includes a trim.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            <li>
              <strong>1 time session</strong> &ndash; Prices vary. Try it and see if it works for you! Most
              people require 2 sessions to get full camouflage of their thinning area.
            </li>
            <li>
              <strong>Prepay 1-month package</strong> &ndash; Prices vary. Includes up to 1200 added hairs over
              2 sessions at 2-week intervals.
            </li>
            <li>
              <strong>Prepay 3-month package</strong> &ndash; Prices vary. Includes 1 session per month for 3
              months adding up to 600 hairs per session.
            </li>
            <li>
              <strong>Prepay 6-month package</strong> &ndash; Prices vary. Includes 2 sessions per month at 2
              weeks apart, up to 600 hairs per session (3600 hairs over 6 months).
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-zinc-100 py-14">
        <div className="mx-auto max-w-5xl px-6 text-ink/80">
          <h2 className="text-2xl font-bold text-ink/80">Fusion Hair Extensions</h2>
          <p className="mt-1 text-sm font-semibold text-orange">
            Installation priced at consultation &ndash; does not include hair
          </p>
          <p className="mt-3">
            Fusion Hair Extensions means a process of fusing individual strand hair extensions with your own
            natural hair. These hair extensions are added close to the scalp, throughout your hair. This
            natural blend helps your hair obtain a natural, beautiful look. This method will last 2 to 5
            months, though we only recommend and guarantee up to 3 months of wearing. Bonds can be custom
            sized for all hair types and can even be made micro small for use around the bang and hairline
            area as well as the top of the head.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-5xl px-6 text-ink/80">
          <h2 className="text-2xl font-bold text-ink/80">Micro Link &amp; Shrink Link Hair Extensions</h2>
          <p className="mt-1 text-sm font-semibold text-orange">
            Installation priced at consultation &ndash; does not include hair
          </p>
          <p className="mt-3">
            Both Micro Link and Shrink Link hair extensions are easy to wear and easy to remove. Shrink Links
            are a bit more durable and tend to slip less but must be completely removed and re-installed.
            Micro Links may slip a bit more, but can be adjusted up to two or three times without removing the
            hair completely. Both are used with I-tip hair. Both methods will last up to 3 months. The best
            feature about using either method is that the hair can be reused up to a year or more if well
            cared for. For this reason, we recommend purchasing top quality hair.
          </p>
        </div>
      </section>

      <section className="bg-zinc-100 py-14">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-2 text-xl font-semibold text-teal-dark">Frequently Asked Questions</h2>
          <p className="mb-5 text-sm text-ink/75">
            Some common questions we are asked about Strand by Strand Hair Extensions
          </p>
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14">
        <PhotoGallery images={galleryImages} />
      </section>
    </>
  );
}
