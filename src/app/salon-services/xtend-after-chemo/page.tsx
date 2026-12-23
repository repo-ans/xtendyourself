import Link from "next/link";
import SplitBanner from "@/components/SplitBanner";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { CITY } from "@/lib/nav";

export const metadata = buildMetadata({
  title: `Xtend it After Chemo Program | ${CITY}, AZ | xTend Yourself`,
  description:
    "A custom hair extension package for cancer survivors and anyone with hair loss — top-quality hair, full install, and ongoing maintenance.",
  path: "/salon-services/xtend-after-chemo",
  image: "/images/xtendyourself-collage.jpg",
});

const schema = serviceSchema({
  name: "Xtend it After Chemo",
  description:
    "A complete hair extension package for cancer survivors and anyone experiencing hair loss, using top-quality, reinstallable hair.",
  path: "/salon-services/xtend-after-chemo",
});

const totalIncludes = [
  "Up to 220 grams of the highest quality hair available in 18″-20″ length",
  "Hair detox service",
  "Texture control of your natural hair",
  "Custom color of your natural hair",
  "Custom blending of multiple shades of extension hair to achieve your ideal color",
  "Cut and style after install",
  "Lunch and drinks",
  "Hair care bundle (includes shampoo, conditioner, brush)",
  "1 maintenance check with removal, up-lift and root touch up at 6 weeks",
];

const upliftIncludes = [
  "Methodical removal, move up and reattachment",
  "Texture control",
  "Color of your new growth",
  "Trim (necessary to maintain healthy grow out)",
  "Style",
];

export default function XtendAfterChemoPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/salon-services" },
          { name: "Xtend it After Chemo", path: "/salon-services/xtend-after-chemo" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SplitBanner
        image="/images/xtendyourself-collage.jpg"
        alt="Hair extensions for cancer survivors"
        bgColor="#264ac1"
        imagePosition="center"
        minHeight={560}
        priority
      >
        <h1 className="text-3xl font-bold sm:text-4xl">The Xtend it After Chemo Program</h1>

        <p className="mt-5 text-white/95">
          Xtend Yourself is not just our name, it is our motto, and we try to live by that motto every day.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-white/95">
          <li>Extend yourself and your knowledge to others.</li>
          <li>Extend a helping hand.</li>
          <li>Extend your time towards others who can make use of it.</li>
          <li>Extend your talent and gifts to those who need them.</li>
        </ul>

        <p className="mt-4 text-white/95">
          I am honored to be able to offer this amazing service to anyone suffering from unwanted hair loss,
          but especially to those who have come out the other side of chemotherapy. Thank you for looking at
          our exclusive hair augmentation service and please know that we are here to answer any questions
          you have.
        </p>
        <p className="mt-4 text-white/95">
          You have options. You aren&rsquo;t tied to wearing scarves or wigs if you choose not to. This
          procedure is not just limited to cancer survivors! This is an amazing way for ANYONE to take charge
          of what and who they see in the mirror. If you have had hair-loss: thinning due to hormonal
          imbalances, auto-immune disorders, or even a really bad decision to get that pixie you thought you
          always wanted and then realized you didn&rsquo;t&hellip;we CAN help.
        </p>
      </SplitBanner>

      <section className="bg-zinc-100 py-14">
        <div className="mx-auto max-w-4xl px-6 text-ink/80">
          <h2 className="text-2xl font-bold">Ensuring Long Term Success</h2>
          <p className="mt-3">
            We use only top-quality hair sourced from Russia and Slovak areas for the healthiest and most
            tangle free hair available. The hair we use should be able to be reinstalled up to 6 months. When
            reinstalling, some length will be removed as we trim and blend, so it is recommended that you
            purchase a small amount of new hair every third tune-up in an effort to maintain length.
          </p>
          <p className="mt-3">
            We ask that you send us a few photos of how your hair looked when you loved it best&hellip; or if
            you are going for a whole new look, send pics of that too.
          </p>
          <p className="mt-3">
            If your growing hair is 2 inches or longer, and you want an option other than a wig or topper,
            please call us to discuss our other options.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-6 text-ink/80">
          <h2 className="text-2xl font-bold">Total package &ndash; Prices vary</h2>
          <p className="mt-1 text-sm font-semibold text-teal-dark">Includes:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {totalIncludes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-zinc-100 py-14">
        <div className="mx-auto max-w-4xl space-y-4 px-6 text-ink/80">
          <h2 className="text-2xl font-bold">
            Up-lift and maintenance appointments required at 8 week intervals &ndash; Prices vary
          </h2>
          <p className="text-sm font-semibold text-teal-dark">Includes:</p>
          <ul className="list-disc space-y-1 pl-5">
            {upliftIncludes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="pt-2">
            Any additional hair needs and/or costs will be discussed during this time. Please note, all new
            install days are LONG&hellip; We estimate between 8-12 hours depending on the length of your own
            hair (the shorter the hair the longer it takes). If you are unable to comfortably sit that long,
            we can break the services up into 2 days, back-to-back for your comfort. For up-lift
            appointments, plan on 5-8 hours in the salon.
          </p>
          <p>
            Currently in treatment? We also provide{" "}
            <Link
              href="/salon-services/cancer-patient-hair-services"
              className="font-semibold text-teal-dark hover:underline"
            >
              complimentary wig trimming and scalp care for cancer patients
            </Link>
            .
          </p>
          <p>
            Please don&rsquo;t hesitate to call or email us with all your questions. If you know someone who
            could benefit from this service and would like to be an angel donor please reach out to us and we
            will work with you. If you are an agency or ministry that would like to help us help you to
            provide this service to someone we are at your service.
          </p>
          <p>
            Please plan on sharing 3-5 photos of your hair that made you feel your very best. We will do
            everything we can to recreate that look and feeling for you.
          </p>
          <p>
            If you are preparing to start your journey through chemotherapy and would like to preserve your
            own hair for use, we would be honored to do that for you. Call and ask us how.
          </p>
        </div>
      </section>
    </>
  );
}
