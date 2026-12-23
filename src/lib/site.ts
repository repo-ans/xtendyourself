// Single source of truth for sitewide facts used in metadata, JSON-LD, and
// click-to-call UI. Change the city, phone, or URL here and it propagates
// everywhere. Values are taken from content already crawled from the live
// site — nothing here is invented. See SEO_CHANGES.md for open questions.

export const SITE = {
  name: "xTend Yourself Hair Salon",
  shortName: "xTend Yourself",
  // Confirmed by the client: Cave Creek, AZ is correct (matches the street
  // address below). The old site's <title> tags inconsistently said "Phoenix
  // AZ" / "Scottsdale" on some pages, but every H1 and this address agree.
  city: "Cave Creek",
  region: "AZ",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://xtendyourself.com").replace(/\/$/, ""),
  phone: "480-207-9996",
  phoneE164: "+14802079996",
  textNumber: "516-816-6452",
  textE164: "+15168166452",
  note: "By Appointment Only",
  facebook: "https://www.facebook.com/xtendyourselfsalon/",
  instagram: "https://www.instagram.com/xtendyourself/",
  defaultDescription:
    "xTend Yourself Hair Salon in Cave Creek, AZ — hair extensions, hair color, and complimentary services for cancer patients. By appointment only. Call or text to book.",
  // Supplied directly by the client. The salon is a private, by-appointment
  // home studio — streetAddress is held back from public/structured data
  // until Niki and the CEO decide whether to publish it (see SEO_CHANGES.md).
  // Flip to true only after that decision is made.
  showStreetAddress: false,
  address: {
    street: "40411 N 69th Pl",
    city: "Cave Creek",
    region: "AZ",
    postalCode: "85331",
    country: "US",
  },
  // No posted hours or geo-coordinates were ever found on the live site (it's
  // an appointment-only private studio). Do not invent these — JSON-LD below
  // omits geo/openingHours until the client supplies them.
  // Taken directly from the Footer copy ("Serving the greater Phoenix, AZ
  // area. Also serving Williams, Parks, Flagstaff & surrounding areas
  // seasonally and by appointment.") — used to drive areaServed in JSON-LD.
  serviceAreas: ["Cave Creek, AZ", "Phoenix, AZ", "Williams, AZ", "Parks, AZ", "Flagstaff, AZ"],
} as const;

export const CITY = SITE.city;

// Identifies this site's rows in the shared public.blog_posts Supabase table
// (one table, multiple sites) — every query against it must filter on this.
export const SUPABASE_SITE_KEY = "xtendyourself";

export const fullAddress = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}, United States`;

export const siteInfo = {
  phone: SITE.phone,
  phoneTel: SITE.phoneE164,
  text: SITE.textNumber,
  textSms: SITE.textE164,
  note: SITE.note,
  facebook: SITE.facebook,
  instagram: SITE.instagram,
  city: `${SITE.city}, ${SITE.region}`,
  address: fullAddress,
};
