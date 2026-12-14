import PageHeader from "@/components/PageHeader";
import PriceTable from "@/components/PriceTable";
import PhotoGallery from "@/components/PhotoGallery";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { CITY } from "@/lib/nav";

const galleryImages = [
  { src: "/images/AVCalla-Liz-2-400x516.jpg", alt: "Hair extension result, side view of layered extensions" },
  { src: "/images/AVCalla-Lisa-9-400x516.jpg", alt: "Hair extension result, long wavy styled extensions" },
  { src: "/images/AVCalla-Mariah-1-400x516.jpg", alt: "Hair extension result, close-up of blended color extensions" },
  { src: "/images/AVCalla-Ashley-3-400x516.jpg", alt: "Hair extension result, full-length styled extensions" },
];

export const metadata = buildMetadata({
  title: `Salon Packages & Hair Extension Pricing | ${CITY}, AZ | xTend Yourself`,
  description: `Gold, Diamond, and Platinum hair extension packages plus haircut & color bundles — an at-a-glance pricing guide for xTend Yourself Hair Salon in ${CITY}, AZ.`,
  path: "/salon-packages",
});

export default function SalonPackagesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/salon-services" },
          { name: "Salon Packages", path: "/salon-packages" },
        ]}
      />
      <PageHeader
        title="Salon Packages"
        subtitle="An at-a-glance view of the variety of packages we offer. Please visit the individual service pages for more detail."
      />

      <section className="mx-auto max-w-4xl space-y-12 px-6 py-16">
        <div>
          <h2 className="mb-4 text-xl font-semibold text-teal-dark">Hair Cut &amp; Color</h2>
          <PriceTable
            rows={[
              { service: "Color | Highlight | Toner | Haircut", price: "$400" },
              { service: "Highlight | Toner | Haircut", price: "$300" },
              { service: "Blanket Color | Haircut", price: "$150" },
              { service: "Double Process or Unicorn Color or Color Correction w/ Haircut", price: "Starting at $400" },
            ]}
          />
        </div>

        <div>
          <h2 className="mb-4 text-xl font-semibold text-teal-dark">XYS Luxury Hair Extensions</h2>
          <PriceTable
            rows={[
              { service: "GOLD Package | 20″ length", price: "Prices vary" },
              { service: "DIAMOND Package | 18″ length", price: "Prices vary" },
              { service: "DIAMOND Package | 20″ length", price: "Prices vary" },
              { service: "PLATINUM Package | 18″ length", price: "Prices vary" },
              { service: "PLATINUM Package | 20″ length", price: "Prices vary" },
            ]}
          />
        </div>

        <div>
          <h2 className="mb-4 text-xl font-semibold text-teal-dark">Mesh Row Hair Extensions</h2>
          <PriceTable
            rows={[
              { service: "DIAMOND Package | 18″ length", price: "$1,100" },
              { service: "PLATINUM Package | 18″ length", price: "$1,220" },
            ]}
          />
        </div>

        <PhotoGallery images={galleryImages} />
      </section>
    </>
  );
}
