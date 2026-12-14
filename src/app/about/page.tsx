import Image from "next/image";
import PatternDivider from "@/components/PatternDivider";
import Testimonials from "@/components/Testimonials";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { CITY } from "@/lib/nav";

export const metadata = buildMetadata({
  title: `About Niki Z. | ${CITY}, AZ Hair Salon | xTend Yourself`,
  description:
    "Meet Niki Z., master hair colorist and extension specialist since 1988, and the certifications behind xTend Yourself Hair Salon.",
  path: "/about",
  image: "/images/NikiOnHorseback.jpg",
});

const certifications = [
  "Great Lengths Certified",
  "Shrink Link Certified",
  "Dream Catchers Certified",
  "Skinny Weft Certified",
  "Chemo Girls Extensions Certified",
  "Micro-Bead Extensions",
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <section className="mx-auto max-w-3xl px-6 py-16 text-ink/80">
        <h1 className="text-3xl font-bold sm:text-4xl">About Xtend Yourself Hair Salon</h1>
        <p className="mt-6">My promise to you, my valued client:</p>
        <p className="mt-4">
          Allow me to perform my tasks today with an open mind, a giving heart, tolerant ears and a soothing
          voice. Let my hands move swiftly and with purpose, creating beautiful results and allow only good
          and healing energy to pass through me to each person I touch. Let me give freely of myself to each
          one, giving only the best of what I have and who I am.
        </p>
      </section>

      <PatternDivider topColor="#ffffff" bottomColor="#006b69" height="auto" className="py-16">
        <div className="mx-auto grid max-w-5xl items-stretch gap-0 overflow-hidden rounded-md shadow-xl sm:grid-cols-2">
          <div className="relative min-h-[320px]">
            <Image
              src="/images/NikiOnHorseback.jpg"
              alt="Niki Z., owner of Xtend Yourself Hair Salon"
              fill
              className="object-cover"
            />
          </div>
          <div className="bg-white p-8 text-ink/80">
            <h2 className="text-xl font-bold">Niki Z.</h2>
            <p className="mt-2">I am Niki, the owner of Xtend Yourself Hair Salon.</p>
            <p className="mt-1 text-sm text-ink/75">
              In the heart of Cave Creek, minutes from downtown. Private studio setting. Call for appointment
              and directions.
            </p>

            <h3 className="mt-5 font-bold">Certifications:</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <p className="mt-5 text-sm">
              Niki Z. has been a hair artisan since 1988, beginning her career on the west coast and
              relocating to NYC in the mid &rsquo;90&rsquo;s. Since then she has worked in Europe and the
              Middle East training and educating salon professionals. She is actively involved in the beauty
              and fashion community in a wide variety of capacities. As a master hair colorist, hair
              extension specialist, hair stylist and makeup artist, she has been recruited to instruct for
              some of the world&rsquo;s leading hair color and extension companies as an onstage presenter at
              hair shows and in salons.
            </p>
            <p className="mt-3 text-sm">
              She is a highly acclaimed instructor within her field and has performed educational
              presentations at hair shows and in salons around the country for many of the world&rsquo;s
              leading hair color and hair extension companies. Niki has been an educator and platform artist
              for such acclaimed companies as Deva Curl, Goldwell, Swarzkopt Int&rsquo;l, Chromastics and
              Microchet, to name a few.
            </p>
            <p className="mt-3 text-sm">
              Her talent and knowledge in the exciting art of hair fashion is evidenced by her professional
              confidence and personal philosophy of &ldquo;telling it like it is.&rdquo; This is a unique and
              refreshing stance in the sometimes hedonistic and often self-serving world of personal beauty.
              Niki Z. is always eager to educate clients as well as the public about their beauty choices and
              options. Constantly striving to Xtend the best of herself, Niki provides straightforward
              information so that each person she touches leaves with sound advice and most
              importantly&hellip;The Perfect Look.
            </p>
          </div>
        </div>
      </PatternDivider>

      <Testimonials />
    </>
  );
}
