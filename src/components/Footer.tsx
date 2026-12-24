import Image from "next/image";
import { siteInfo } from "@/lib/nav";
import PatternDivider from "@/components/PatternDivider";
import { TelLink, SmsLink } from "@/components/ContactLinks";

const currentYear = new Date().getFullYear();

function SocialIcons() {
  return (
    <div className="flex gap-4">
      <a
        href={siteInfo.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow xTend Yourself on Facebook (opens in a new tab)"
        className="-mx-2 -my-2 inline-flex items-center px-2 py-2 text-white/80 hover:text-orange"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
        </svg>
      </a>
      <a
        href={siteInfo.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow xTend Yourself on Instagram (opens in a new tab)"
        className="-mx-2 -my-2 inline-flex items-center px-2 py-2 text-white/80 hover:text-orange"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4.56.21 1.08.52 1.5.94.42.42.73.94.94 1.5.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43-.21.56-.52 1.08-.94 1.5-.42.42-.94.73-1.5.94-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.17 4.17 0 0 1-1.5-.94 4.17 4.17 0 0 1-.94-1.5c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43.21-.56.52-1.08.94-1.5.42-.42.94-.73 1.5-.94.46-.16 1.26-.35 2.43-.4C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5.01-4.73.07-.96.04-1.48.2-1.83.34-.46.18-.79.39-1.13.74-.35.34-.56.67-.74 1.13-.14.35-.3.87-.34 1.83-.06 1.23-.07 1.58-.07 4.73s.01 3.5.07 4.73c.04.96.2 1.48.34 1.83.18.46.39.79.74 1.13.34.35.67.56 1.13.74.35.14.87.3 1.83.34 1.23.06 1.58.07 4.73.07s3.5-.01 4.73-.07c.96-.04 1.48-.2 1.83-.34.46-.18.79-.39 1.13-.74.35-.34.56-.67.74-1.13.14-.35.3-.87.34-1.83.06-1.23.07-1.58.07-4.73s-.01-3.5-.07-4.73c-.04-.96-.2-1.48-.34-1.83a3 3 0 0 0-.74-1.13 3 3 0 0 0-1.13-.74c-.35-.14-.87-.3-1.83-.34C15.5 4.01 15.15 4 12 4Zm0 3.08A4.92 4.92 0 1 1 12 16.9 4.92 4.92 0 0 1 12 7.08Zm0 1.8a3.12 3.12 0 1 0 0 6.24 3.12 3.12 0 0 0 0-6.24Zm5.12-1.98a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z" />
        </svg>
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto bg-teal-dark text-white">
      <PatternDivider topColor="#ffffff" bottomColor="#006b69" height={110} />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 text-sm md:grid-cols-3">
        <div className="space-y-3 text-white/85">
          <p>
            Serving the greater Phoenix, AZ area. Also serving Williams, Parks, Flagstaff &amp; surrounding
            areas seasonally and by appointment. Military and first responders enjoy 20% discount.
          </p>
          <p>Due to insurance restrictions, children under the age of 10 are not permitted in the salon.</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <Image
            src="/images/xtend-yourself-logo-glow-teal.png"
            alt="xTend Yourself Hair Salon"
            width={287}
            height={105}
            className="h-10 w-auto"
          />
          <p className="text-white/75">
            In the heart of Cave Creek, minutes from downtown.
            <br />
            Private studio setting. Call for appointment and directions.
          </p>
          <p className="text-white/75">&copy; XtendYourself, {currentYear}.</p>
        </div>

        <div className="flex flex-col items-center gap-2 text-center text-white/85 md:items-end md:text-right">
          <p className="font-bold tracking-wide text-orange uppercase">LGBTQ Friendly</p>
          <p>
            <TelLink className="hover:text-orange">{siteInfo.phone}</TelLink>
            {" | "}
            <SmsLink className="hover:text-orange">Text us</SmsLink>
          </p>
          <SocialIcons />
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        Designed and Developed By Aniya Network Solutions Inc.
      </div>
    </footer>
  );
}
