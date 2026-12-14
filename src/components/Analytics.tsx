import Script from "next/script";

// GA4 is configured inside this GTM container, not in code — no gtag/GA
// Measurement ID is ever baked into the app.
export const GTM_ID = "GTM-PCWSSXLL";

// Loaded with strategy="afterInteractive" so it never blocks render.
export default function Analytics() {
  return (
    <Script id="gtm-init" strategy="afterInteractive">
      {`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
        var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
        j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${GTM_ID}');
      `}
    </Script>
  );
}
