import SplitBanner from "@/components/SplitBanner";
import PhotoGallery from "@/components/PhotoGallery";
import Testimonials from "@/components/Testimonials";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { CITY } from "@/lib/nav";

export const metadata = buildMetadata({
  title: `Hair Restore Enhancement System | ${CITY}, AZ | xTend Yourself`,
  description: `A lightweight, gentle mesh hair restoration system for thin, brittle, or chemo-related hair loss. Custom-built and fitted at xTend Yourself in ${CITY}, AZ.`,
  path: "/salon-services/hair-restore-system",
  image: "/images/AVCalla-Amber-4.jpg",
});

const schema = serviceSchema({
  name: "Hair Restore Enhancement System",
  description:
    "A bespoke mesh and meshless hair restoration system that protects thin or fragile hair and scalp while allowing hair to grow.",
  path: "/salon-services/hair-restore-system",
});

const galleryImages = [
  { src: "/images/hair-restore-1-400x516.jpg", alt: "Hair restore enhancement system, front view result" },
  { src: "/images/hair-restore-2-400x516.jpg", alt: "Hair restore enhancement system, full coverage result" },
  { src: "/images/hair-restore-3-400x516.jpg", alt: "Hair restore enhancement system, styled result" },
  { src: "/images/hair-restore-4-400x516.jpg", alt: "Hair restore enhancement system, close-up blend" },
];

const includes = [
  "Hair",
  "Topper",
  "Initial build",
  "Custom color of unit",
  "Color of growing hair if needed",
  "2 up-lift (tightening) services at 4 weeks apart",
  "Wash and style at build and at up-lift appointments",
];

export default function HairRestoreSystemPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/salon-services" },
          { name: "Hair Restore Enhancement System", path: "/salon-services/hair-restore-system" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SplitBanner
        image="/images/AVCalla-Amber-4.jpg"
        alt="Hair restore enhancement system"
        bgColor="#00bf92"
        imagePosition="top"
        minHeight={760}
        priority
      >
        <h1 className="text-3xl font-bold sm:text-4xl">Hair Restore Enhancement System</h1>
        <p className="mt-2 text-lg font-semibold text-white/90">
          Know virally online as the mesh and meshless hair restoration systems
        </p>

        <p className="mt-6 text-white/95">
          This is the perfect service for anyone who has extremely thin, brittle, fine hair and wants to
          protect their hair and scalp while allowing the hair to grow. Great for after chemotherapy or
          illness-related hair loss where you need to be extra careful not to add weight or tension to the
          existing natural hair. Perfect for those who want the added length and volume of extensions but
          have fine hair on top and crown.
        </p>
        <p className="mt-4 text-white/95">
          We create a bespoke system for you, on your head. You can wear this for up to 3 months but must
          visit every 4 weeks for tightening services. At the end of three months, we will remove your
          system and rebuild it for you. With proper care, you may be able to reinstall the same hair for up
          to a year.
        </p>
        <p className="mt-4 text-white/95">
          We have found that this system can protect your fragile hair and scalp allowing your hair to grow
          in thicker and longer than it may otherwise have. Our goal is to get you out of the system as soon
          as possible and let you enjoy your own crowning glory.
        </p>

        <p className="mt-6">
          <span className="font-bold">Partial Bespoke Custom Unit (priced at consultation)</span>
        </p>
        <p className="mt-1 text-white/95">
          &ndash; 3-4 rows of added hair wefts for partial coverage and fullness.
        </p>

        <p className="mt-4">
          <span className="font-bold">Full Bespoke Custom Unit (priced at consultation)</span>
          <span className="text-white/95">
            {" "}
            &ndash; up to 10 rows of added hair wefts for full head coverage, fullness and length.
          </span>
        </p>

        <p className="mt-6 font-bold">Includes:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-white/95">
          {includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="mt-6 font-bold">A la carte removal and rebuild/reinstall service (not including hair):</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-white/95">
          <li>
            Full <span className="font-bold">(priced at consultation)</span>
          </li>
          <li>
            Partial <span className="font-bold">(priced at consultation)</span>
          </li>
        </ul>

        <p className="mt-4 font-bold">A la carte up-lift (priced at consultation)</p>
      </SplitBanner>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <PhotoGallery images={galleryImages} />
      </section>

      <Testimonials />
    </>
  );
}
