import Link from "next/link";
import HeroSlider, { type Slide } from "@/components/HeroSlider";
import Testimonials from "@/components/Testimonials";
import PatternDivider from "@/components/PatternDivider";
import ThreePanelBand from "@/components/ThreePanelBand";
import VideoSection from "@/components/VideoSection";
import { CITY } from "@/lib/nav";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `Hair Extensions & Color Salon in ${CITY}, AZ | xTend Yourself`,
  description:
    "Hair extensions, hair color, and complimentary services for cancer patients at xTend Yourself Hair Salon in Cave Creek, AZ. By appointment only.",
  path: "/",
  image: "/images/AVCalla-Mariah-2-1.jpg",
});

const slides: Slide[] = [
  {
    heading: "Hair Extensions",
    sub: "We specialize in a wide range of methods to fit any budget",
    buttonLabel: "Hair Extensions",
    buttonHref: "/salon-services/hair-extension-prices",
    image: "/images/AVCalla-Mariah-2-1.jpg",
    alt: "Model with hair extensions at a horse ranch",
    contentAlign: "right",
  },
  {
    heading: `Hair Color Services ${CITY}, AZ`,
    sub: "Highlights, lowlights, color correction and even Unicorn hair",
    buttonLabel: "Hair Color",
    buttonHref: "/salon-services/hair-color-services",
    image: "/images/AVCalla-Lisa-4.jpg",
    alt: "Model with vivid blue hair color",
  },
];

const certifications = [
  "Great Lengths Certified",
  "Shrink Link Certified",
  "Dream Catchers Certified",
  "Skinny Weft Certified",
  "Micro-Bead Extensions",
  "Chemo Girls Extensions Certified",
];

export default function Home() {
  return (
    <>
      <HeroSlider slides={slides} />

      <Testimonials />

      <PatternDivider topColor="#ffffff" bottomColor="#ffffff" height={110} />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h1 className="text-2xl font-bold text-ink/80 sm:text-3xl">
            Xtend Yourself Hair Salon in {CITY}, AZ
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-ink/70">
            Offering haircuts, hair coloring and hair extensions to fit every budget.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-ink/70">
            We also offer{" "}
            <Link href="/salon-services/cancer-patient-hair-services" className="font-semibold text-teal-dark hover:underline">
              complimentary hair services for cancer patients
            </Link>{" "}
            and the{" "}
            <Link href="/salon-services/xtend-after-chemo" className="font-semibold text-teal-dark hover:underline">
              Xtend it After Chemo hair extension program
            </Link>{" "}
            for cancer survivors.
          </p>
          <div className="mx-auto mt-6 h-px w-16 bg-ink/20" />
        </div>

        <div className="mx-auto mt-14 max-w-4xl px-6 text-center">
          <h2 className="text-xl font-bold text-ink/80">XYS Luxury Hair Extension Creator</h2>
          <p className="mx-auto mt-4 max-w-3xl text-ink/70">
            Niki Z. has been a hair artisan since 1988, beginning her career on the west coast and
            relocating to NYC in the mid &rsquo;90&rsquo;s. Since then she has worked in Europe and the
            Middle East training and educating salon professionals. She is actively involved in the beauty
            and fashion community in a wide variety of capacities. As a master hair colorist, hair
            extension specialist, hair stylist and makeup artist, she has been recruited to instruct for
            some of the world&rsquo;s leading hair color and extension companies as an onstage presenter at
            hair shows and in salons.
          </p>

          <h3 className="mt-8 font-bold text-ink/80">Additional Certifications:</h3>
          <div className="mx-auto mt-5 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
            {certifications.map((c) => (
              <div
                key={c}
                className="flex flex-col items-center gap-2 rounded-lg border border-ink/10 bg-white px-4 py-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-teal-dark">
                  <path
                    d="M12 2.5 14.3 7l5 .73-3.6 3.5.85 5-4.55-2.4L7.45 16.2l.85-5-3.6-3.5 5-.73L12 2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="9.5" r="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M9 15.5 8 21l4-2 4 2-1-5.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span className="text-center text-sm font-semibold text-ink/70">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ThreePanelBand />

      <VideoSection />
    </>
  );
}
