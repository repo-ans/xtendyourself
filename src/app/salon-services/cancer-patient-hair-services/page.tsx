import Link from "next/link";
import SplitBanner from "@/components/SplitBanner";
import PhotoGallery from "@/components/PhotoGallery";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { CITY } from "@/lib/nav";

export const metadata = buildMetadata({
  title: `Free Hair Services for Cancer Patients | ${CITY}, AZ | xTend Yourself`,
  description: `Complimentary scalp care, wig trimming, and a free post-chemo cut & color for cancer patients at xTend Yourself Hair Salon in ${CITY}, AZ. A private, caring space.`,
  path: "/salon-services/cancer-patient-hair-services",
  image: "/images/Depositphotos_379731966_XL.jpg",
});

const schema = serviceSchema({
  name: "Complimentary Hair Services for Cancer Patients",
  description:
    "Free scalp cleaning, wig trimming and alterations, and a complimentary first post-chemo cut and color for cancer patients.",
  path: "/salon-services/cancer-patient-hair-services",
});

const galleryImages = [
  { src: "/images/Depositphotos_178891516_l-2015-400x516.jpg", alt: "Wig trimming and styling service" },
  { src: "/images/Depositphotos_85885990_s-2019-400x516.jpg", alt: "Scalp cleaning and wig care service" },
  { src: "/images/Depositphotos_150790680_l-2015-400x516.jpg", alt: "Cranial prosthesis fitting and care" },
];

export default function CancerPatientHairServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/salon-services" },
          { name: "Cancer Patient Hair Services", path: "/salon-services/cancer-patient-hair-services" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SplitBanner
        image="/images/Depositphotos_379731966_XL.jpg"
        alt="Cancer patient celebrating with a headscarf"
        bgColor="#9433aa"
        imagePosition="top"
        minHeight={560}
        priority
      >
        <h1 className="text-3xl font-bold sm:text-4xl">Complimentary Hair Services for Cancer Patients</h1>
        <p className="mt-2 text-xl font-semibold">You&rsquo;ve Got This!</p>
        <p className="mt-6 text-white/95">
          Xtend Yourself Salon is about more than just superficial enhancements. We believe in extending
          ourselves to our community in any way we can. We provide a private, safe, caring space for all
          cancer/chemo patients who are going through the emotionally difficult process of losing their hair
          and transitioning to wearing a cranial prosthesis (wig).
        </p>
        <p className="mt-4 text-white/95">
          We are dedicated to helping you go through this with dignity and offer you our personal attention.
          We provide, <span className="font-bold">free of charge</span>, scalp cleaning for anyone who has
          decided to take control of their chemo related hair loss, scalp massage with skin cleanse and
          quality, private care.
        </p>
      </SplitBanner>

      <section className="bg-zinc-100 py-12">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold text-ink/80">We also provide for free:</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/70">
            <li>Wig trimming/cutting</li>
            <li>Minor wig alterations</li>
            <li>Wig care and cleaning advice</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 px-6 py-16 text-ink/80">
        <p>
          If you have a wig that has a value of over $200, you will be required to sign a release/waiver of
          liability agreement stating that you do not hold Xtend Yourself Salon, it&rsquo;s employees or owner
          at fault if something unexpected were to happen to your wig.
        </p>
        <p>
          We ALSO provide, free of charge for anyone post chemo, their first post chemo cut and color service
          as a CELEBRATION of coming out the other side!
        </p>
        <p>
          If you or someone you know is currently making the transition to enter chemo treatment, is currently
          wearing a cranial prosthetic due to cancer related issues, or has come out the other side and is in
          need of their first post chemo cut and color please consider visiting us at Xtend Yourself Hair
          Salon!
        </p>
        <p className="text-xl font-semibold">Be healthy! Be happy! Be good to yourself!</p>
        <p>
          Ready for hair extensions after treatment? See our{" "}
          <Link href="/salon-services/xtend-after-chemo" className="font-semibold text-teal-dark hover:underline">
            Xtend it After Chemo program
          </Link>
          .
        </p>

        <PhotoGallery images={galleryImages} />
      </section>
    </>
  );
}
