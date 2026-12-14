import PageHeader from "@/components/PageHeader";
import PriceTable from "@/components/PriceTable";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { siteInfo, CITY } from "@/lib/nav";

export const metadata = buildMetadata({
  title: `A La Carte Salon Services & Pricing | ${CITY}, AZ | xTend Yourself`,
  description: `Haircuts, color, highlights, and toner priced individually — see starting prices for every a la carte service at xTend Yourself Hair Salon in ${CITY}, AZ.`,
  path: "/a-la-carte-salon-services",
});

export default function ALaCartePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/salon-services" },
          { name: "A La Carte Salon Services", path: "/a-la-carte-salon-services" },
        ]}
      />
      <PageHeader
        title="A la Carte Salon Services"
        subtitle={`Call ${siteInfo.phone} to book your appointment today!`}
      />

      <section className="mx-auto max-w-4xl space-y-10 px-6 py-16">
        <PriceTable
          title="Service — Starting at"
          rows={[
            { service: "Haircut", price: "$85" },
            { service: "Customized Cut and Style", price: "$150" },
            { service: "Hair Detox Service", price: "$85" },
            { service: "Blanket Hair Color", price: "$85" },
            { service: "Full Highlight", price: "$275" },
            { service: "Partial Highlight", price: "$200" },
            { service: "Toner", price: "$50" },
            { service: "Double Process Color", price: "$350" },
            { service: "Double Process Relighten", price: "$250" },
            { service: "Universal Blonding", price: "$350" },
            { service: "Unicorn Color", price: "$350" },
            { service: "Refresher Color – No Lightening", price: "$150" },
            { service: "Retouch Color with Less than 1″ Growth", price: "$200" },
          ]}
        />

        <PriceTable
          title="Packaged Salon Services"
          rows={[
            { service: "Color | Highlight | Toner | Haircut", price: "$400" },
            { service: "Highlight | Toner | Haircut", price: "$300" },
            { service: "Blanket Color | Haircut", price: "$150" },
            { service: "Double Process or Unicorn Color or Color Correction w/ Haircut", price: "Starting at $350" },
          ]}
        />
      </section>
    </>
  );
}
