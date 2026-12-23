import Link from "next/link";
import SplitBanner from "@/components/SplitBanner";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { CITY } from "@/lib/nav";

export const metadata = buildMetadata({
  title: `Salon Services in ${CITY}, AZ | xTend Yourself`,
  description:
    "Hair extensions, hair color, cancer patient services, hair restore, and scalp care — all at xTend Yourself Hair Salon, a private, by-appointment studio.",
  path: "/salon-services",
  image: "/images/AVCalla-Ashley-5-1-400x516.jpg",
});

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-1 text-white/95">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function SalonServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Salon Services", path: "/salon-services" }]} />
      <section className="mx-auto max-w-3xl px-6 py-16 text-center text-ink/80">
        <h1 className="text-3xl font-bold sm:text-4xl">At Your Service</h1>
        <p className="mt-2 text-lg text-ink/75">The Phoenix valley&rsquo;s best hair salon</p>
      </section>

      <SplitBanner image="/images/AVCalla-Ashley-5-1-400x516.jpg" alt="Hair extensions" bgColor="#d3006d" priority>
        <h2 className="text-2xl font-bold sm:text-3xl">Hair Extensions</h2>
        <p className="mt-2 text-white/95">An array of hair extension options to suit every need.</p>
        <List
          items={[
            "XYS Luxury Hair Extensions",
            "Fusion Hair Extensions",
            "Universal Wefted Hair Extensions",
            "K Tips",
            "Strand By Strand",
            "Mesh Row Hair Extensions",
            "Sewless Weft Hair Extensions",
          ]}
        />
      </SplitBanner>

      <SplitBanner image="/images/AVCalla-Lisa-3.jpg" alt="Hair color services" bgColor="#ff5400" reverse>
        <h2 className="text-2xl font-bold sm:text-3xl">Hair Color Services</h2>
        <p className="mt-2 text-white/95">Highlights, lowlights, color correction and even Unicorn hair.</p>
        <List
          items={[
            "Hair Color Changes",
            "Double Process Hair Color",
            "Dimensional Hair Color",
            "Hair Color Correction",
            "Blanket Hair Color",
            "Fantasy Hair Color",
            "Wig Coloring",
            "Extenson Coloring",
            "Hair Piece Coloring",
          ]}
        />
      </SplitBanner>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center text-ink/80">
        <h2 className="text-2xl font-bold sm:text-3xl">Welcome to a Safe Space</h2>
        <p className="mt-2 text-lg text-ink/75">Enjoy complete privacy during your visit</p>
        <p className="mt-4">
          Xtend Yourself is a private, by-appointment-only studio — with just one client on the property at a
          time, you&rsquo;ll have Niki&rsquo;s undivided attention in a calm, relaxed space the whole visit through.
        </p>
      </section>

      <SplitBanner image="/images/xtendyourself-collage.jpg" alt="Xtend it after chemo" bgColor="#264ac1" imagePosition="center">
        <h2 className="text-2xl font-bold sm:text-3xl">Xtend it After Chemo!</h2>
        <p className="mt-2 text-white/95">Hair extensions for Cancer survivors.</p>
        <p className="mt-4 text-white/95">
          Xtend Yourself is not just our name, it is our motto, and we try to live by that motto every day.
        </p>
        <List
          items={[
            "Extend yourself and your knowledge to others.",
            "Extend a helping hand.",
            "Extend your time towards others who can make use of it.",
            "Extend your talent and gifts to those who need them.",
          ]}
        />
        <Link
          href="/salon-services/xtend-after-chemo"
          className="mt-4 inline-block font-semibold text-white underline underline-offset-4 hover:text-white/80"
        >
          Learn more about the Xtend it After Chemo program
        </Link>
      </SplitBanner>

      <SplitBanner image="/images/hair-restore-2-400x516.jpg" alt="Hair restore enhancement system" bgColor="#00bf92" reverse>
        <h2 className="text-2xl font-bold sm:text-3xl">Hair Restore Enhancement System</h2>
        <p className="mt-2 text-white/95">
          Perfect for those with extremely thin, brittle or fine hair and want to protect their hair and scalp
          while allowing the hair to grow.
        </p>
        <List items={["Lightweight", "Durable", "Gentle"]} />
      </SplitBanner>

      <SplitBanner image="/images/Depositphotos_85885990_s-2019-400x516.jpg" alt="Scalp cleaning and wig trimming" bgColor="#9433aa" imagePosition="center" minHeight={460}>
        <h2 className="text-2xl font-bold sm:text-3xl">Scalp Cleaning | Wig Trimming</h2>
        <p className="mt-2 text-white/95">
          We provide, free of charge, scalp cleaning for anyone who has decided to take control of their
          chemo related hair loss.
        </p>
        <List
          items={["Wig trimming", "Wig cutting and style", "Minor wig alterations", "Wig care and cleaning advice"]}
        />
        <Link
          href="/salon-services/cancer-patient-hair-services"
          className="mt-4 inline-block font-semibold text-white underline underline-offset-4 hover:text-white/80"
        >
          Learn more about free hair services for cancer patients
        </Link>
      </SplitBanner>
    </>
  );
}
