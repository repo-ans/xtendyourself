import PriceTable from "@/components/PriceTable";
import SplitBanner from "@/components/SplitBanner";
import PhotoGallery from "@/components/PhotoGallery";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { CITY } from "@/lib/nav";

const galleryImages = [
  { src: "/images/AVCalla-Brittany-WM-2-400x516.jpg", alt: "Hair color result, warm blonde balayage" },
  { src: "/images/AVCalla-Crystal-1-400x516.jpg", alt: "Hair color result, dimensional brunette color" },
  { src: "/images/AVCalla-Brittany-1-400x516.jpg", alt: "Hair color result, soft highlight and lowlight blend" },
  { src: "/images/AVCalla-Lisa-7-400x516.jpg", alt: "Hair color result, vibrant color correction" },
];

export const metadata = buildMetadata({
  title: `Hair Color Services | ${CITY}, AZ | xTend Yourself`,
  description: `Highlights, lowlights, color correction, double process, and unicorn hair color at xTend Yourself Hair Salon in ${CITY}, AZ. Book a consultation today.`,
  path: "/salon-services/hair-color-services",
  image: "/images/AVCalla-Brittany-WM-2-400x516.jpg",
});

const schema = serviceSchema({
  name: "Hair Color Services",
  description:
    "Highlights, lowlights, color correction, double process, dimensional color, and unicorn/fantasy hair color.",
  path: "/salon-services/hair-color-services",
});

const topics = ["Highlights", "Lowlights", "Unicorn Hair Color", "Color Correction", "Double Process Hair Color"];

const packages = [
  { service: "Blanket color & highlighting service & toner & haircut", price: "$350" },
  { service: "Highlighting service & toner & haircut", price: "$275" },
  { service: "Blanket color & haircut", price: "$150" },
  { service: "Double Process or Unicorn Color or Color Correction & Haircut", price: "$400 and up" },
];

export default function HairColorServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/salon-services" },
          { name: "Hair Color Services", path: "/salon-services/hair-color-services" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SplitBanner image="/images/AVCalla-Jenn-4.jpg" alt="Hair color and cut service at xTend Yourself" bgColor="#ff5400" priority>
        <h1 className="text-3xl font-bold sm:text-4xl">Hair Color &amp; Hair Cut Packages</h1>
        <ol className="mt-5 space-y-1 text-white/95">
          {packages.map((p, i) => (
            <li key={p.service}>
              {i + 1}. {p.service} &ndash; <span className="font-bold">{p.price}</span>
            </li>
          ))}
        </ol>

        <h2 className="mt-8 text-2xl font-bold">Choosing the Right Hair Color</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-white/95">
          {topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </SplitBanner>

      <section className="mx-auto max-w-4xl space-y-10 px-6 py-12 text-ink/80">
        <div>
          <h3 className="text-3xl font-semibold text-orange">Hair Highlights and Lowlights</h3>
          <p className="mt-3">
            Highlights add lighter color to dark hair whereas lowlights add darker color to light hair. Used
            separately or together, they give an outdoorsy sun-kissed look to your features. For artificially
            colored hair, highlights and/or lowlights provide the textured look of naturalness. And for natural
            hair, they provide added texture, shine and definition. Either can be created using hair color or
            extensions. Ombre color can also be created by installing extensions or with coloring techniques.
          </p>
        </div>

        <div>
          <h3 className="text-3xl font-semibold text-orange">
            Hair Color Changes, Double Process, Dimensional Color &amp; Color Correction
          </h3>
          <p className="mt-1 text-sm font-semibold text-teal-dark">Dimensional Color: starting at $200.</p>
          <p className="mt-1 text-sm font-semibold text-teal-dark">
            Blonding, Double Process &amp; Color Correction: price upon consultation.
          </p>
          <p className="mt-3">
            Unhappy with your current hair color? Can&rsquo;t get that natural redhead look? Is your blonde
            brassy and broken? We specialize in color corrections and customizing dimensional color just for
            you. We specialize in hair painting techniques for creating natural, believable, streak-free
            highlights using ecologically friendly, biodegradable tissue instead of foils. There is no harsh
            line during grow out and it&rsquo;s light and comfortable while processing.
          </p>
          <p className="mt-3">
            A color correction is any color service going from dark to light, brassy to soft, switching between
            color palettes (i.e. red to blonde, black to brown, stripes to soft ombre, etc.). The final desired
            outcome of a color correction can sometimes be achieved in one visit, however, often it can take
            several visits to achieve the desired result and to maintain the health and integrity of your hair.
            A consultation is always recommended so we can outline a plan of action that you are comfortable
            with, and to honestly assess what is and isn&rsquo;t possible.
          </p>
        </div>

        <div>
          <h3 className="text-3xl font-semibold text-orange">Blanket Hair Color (Global Color)</h3>
          <p className="mt-1 text-sm font-semibold text-teal-dark">Starting at $150.</p>
          <p className="mt-3">
            For an all over color, grey reduction color, touch-up, going all over lighter or darker or just
            getting a wash of color over your natural hair color.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-3xl font-semibold text-orange">Unicorn Hair Color | Fantasy Hair Color</h3>
            <p className="mt-2">
              Starting at $400. Prices vary based on the number of colors chosen, hair length, and the
              complexity of the desired result.
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-3xl font-semibold text-orange">Unicorn Hair Color | Fantasy Hair Color Retouch</h3>
            <p className="mt-2">
              Starting at $250. Prices vary based on the number of colors chosen, hair length, and the
              complexity of the desired result.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-semibold text-orange">Coloring Your Extensions</h3>
          <p className="mt-1 text-sm font-semibold text-teal-dark">Requires a consultation in order to determine cost</p>
          <p className="mt-3">
            Yes, most natural hair extensions can be colored within reason. The higher the quality, raw virgin
            hair, the more options you have for customizing the color. The more the extension hair was
            processed in the factory, the smaller your options. Going darker or brighter is usually
            straightforward. Going slightly lighter or adding a few highlights can usually be done on high
            quality hair. Going very light is not recommended.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-16">
        <h2 className="mb-4 text-3xl font-semibold text-teal-dark">Curly Hair Specialty Cut</h2>
        <PriceTable
          rows={[
            { service: "Curly hair specialty cut first time with care package", price: "$200" },
            { service: "Curly hair specialty cut full service", price: "$150" },
            { service: "Curly hair specialty dry cut only", price: "$85" },
            { service: "Curly hair styling lesson", price: "$75" },
          ]}
        />
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-16">
        <PhotoGallery images={galleryImages} />
      </section>
    </>
  );
}
