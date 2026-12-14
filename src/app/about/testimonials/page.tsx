import PageHeader from "@/components/PageHeader";
import { Star } from "lucide-react";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { CITY } from "@/lib/nav";
import { hairSalonReviewSchema } from "@/lib/structured-data";

export const metadata = buildMetadata({
  title: `Client Reviews & Testimonials | ${CITY}, AZ | xTend Yourself`,
  description:
    "Real client testimonials about hair extensions, color, and curly hair cuts from xTend Yourself Hair Salon, shared in clients' own words.",
  path: "/about/testimonials",
});

const reviews: { headline: string; body: string; name?: string }[] = [
  {
    headline: "I had the best experience with Niki!",
    body: "She has everything, all the tools, set up, and product of a high-end salon without the exposure and hectic atmosphere – very classy! When you go you will get what I mean. Niki set up her business initially in AZ to assist cancer patients with hair services. She began her career in NYC and abroad, so she is a pro with funky color, cuts, extensions etc. and gets the city style vibe thing – working well also with the LGBT community! I've also noticed how great she is with clients who have challenges managing their natural curl. On two occasions it was nice to see her coaching clients with techniques they can use to enhance their natural texture. I love this gal, but more importantly, she is an expert! Save yourself a trip to Scottsdale for hair – if you want quality, style, fair pricing and privacy locally – this experience is completely SPOT ON. I feel fortunate to have discovered her in Cave Creek. If you're savvy, you may find yourself making the trip from Scottsdale to Cave Creek! Check her out!",
  },
  {
    headline: "Niki always cut and colored my hair beautifully",
    body: "I met Niki at Jason Croy Salon in 2005. Niki always cut and colored my hair beautifully. Not only is Niki a personable hair professional, she listened to my needs and I was always more than satisfied. NYC needs Niki back and so do I.",
    name: "Rodie Kaiser",
  },
  {
    headline: "I came out of the salon with amazing bouncy sexy curls and loved it!",
    body: "I have natural waves but throughout the years it got damaged so when I wash and leave it… it looks like a mop. I went to Niki Z. once and she did the amazing magic on my hair! I came out of the salon with amazing bouncy sexy curls and loved it! She has ability to also pick the right color to suit me! Simply talented and helps to have a hairdresser with nice bubbly personality and gorgeous hair as well",
    name: "Karen Pereira",
  },
  {
    headline: "Her professional approach and attention to detail hooked me forever!",
    body: "My first experience with Niki when she was with Curls Gone Wild was amazing! Her professional approach and attention to detail hooked me forever! I was so glad to have finally found a hairdresser who truly understood every aspect of curly hair! And not just curly hair in general, but she took the time to understand MY curls! Her hair cut was like nothing I have ever had! And the color is rich and vibrant, with texture and dimension! I have spent way too many years and way too much money in expensive trendy salons! I am so glad I have found Niki! I feel like my hair is finally in good hands! And, that I finally know how to handle my hair too! Thanks to Niki, I now can rock curly beautiful extensions! They look completely natural! It is great having a hairdresser that is both knowledgeable and experienced. She has mastered several hair extension techniques which allows me to pick the best for my personal desires. She always puts the continued health and growth of my natural hair as first priority. Thanks to Niki, my curly long hair dreams have become my reality!",
    name: "Danielle Gilmore",
  },
  {
    headline: "I have so much hair envy going on as when Niki does my hair!",
    body: "Niki transformed my hair from a block bleach blonde to a fabulous natural beach blonde while I was in Doha. Never have I had so much hair envy going on as when Niki did my hair! She used her fabulous painting on technique. I have recently moved back to London and went to Harvey Nicks which advertised the same technique. Well it wasn't even close to Niki's skills; if only I was in the states all my hair worries would be over!",
    name: "Hannah Falconer",
  },
  {
    headline: "Her suggestions on color and expertise on cut & style always got me rave reviews!",
    body: "I was never so happy with my hair as the 20-year span that Niki did my hairstyle. From raging reds and deep violets to Japanese straightening, her suggestions on color and expertise on cut & style always got me rave reviews! I was never so happy as those years when Niki did my hair and it has been a real quest to find someone as talented over the past years to replace her.",
    name: "Marion",
  },
  {
    headline: "Niki made me very comfortable and boosted my confidence",
    body: "As someone who is uneasy around new people, new environments can be difficult. My family move to a new country every couple of years and this means a new salon. New stylist. Moving so often has exposed me to more than my share of tearfully bad haircuts and I usually wait as long as possible to book into a new place. Sometimes a year or more. Within my first few weeks in Doha I was extremely fortunate to be referred to Niki. I was told she would be perfect for me and not to worry about anything. I gave my usual polite response but booked an appointment and held my breath. I never should have worried. Niki is amazing. She instantly put me at ease, was very receptive to my ideas, was very forthright about what would and wouldn't work for my hair and how we could get the result I wanted. My color was always stunning and the haircut perfectly structured. Niki made me very comfortable, boosted my confidence, and even taught me how to better look after my hair. I cannot recommend Niki enough. I wish she had moved to Australia with me.",
    name: "Candice Basey-Fisher",
  },
  {
    headline: "Nikki has been an absolute godsend!",
    body: "I had no idea what to expect trying to regrow my hair after chemo, and she has walked my clueless-to-anything-related-to-hair/makeup/etc self through each step of the process and has helped me have fun trying new styles/colors along the way. I drive from North Phoenix to be able to work with her, and it's worth every minute of it!",
    name: "Lisa Chandler",
  },
  {
    headline: "Hands down best hair artist!",
    body: "Niki is not only sweet, she is super knowledgeable about hair extensions! Best experience I've ever had! 5 stars!",
    name: "Sally Schmidt",
  },
  {
    headline: "Beautiful results! Amazing results!",
    body: "She saved my hair with the best color correction. I love the soft blended results.",
    name: "Leah Wade",
  },
  {
    headline: "AMAZING!",
    body: "Niki is an absolute artist. She was able to take a head of above-the-shoulder, scraggly, thinning hair (aka “rat's nest”), and transform it into a platform of natural-looking, long, flowing locks! Her coloring skills are incredible— selecting the best combinations of very gentle products to flatter the client's tones and blend seamlessly with the extensions. Her cuts accentuate the positive and hide flaws. Her pricing is 1/4 of what the salons in NY and DC charge. And to top everything off is Niki's personality. She is very trustworthy, personable, friendly, and accommodating. You just can't go wrong, if you choose to go to Xtend Yourself Salon. You deserve to look fantastic!!",
    name: "Paula Pascarella",
  },
  {
    headline: "Nikki by far is THE best!",
    body: "I have been getting extensions for years. Nikki by far is THE best! She is extremely knowledgeable about many different kinds of extensions and hair color. My color is healthy and so natural looking. She not only makes my hair look great but cares about hair health. She has taught me how to care for my fragile hair and it is much healthier because of it. She customizes my extensions and I have never been happier with them. Nikki is amazing!",
    name: "Kathryn Esposito",
  },
  {
    headline: "I live in Hawaii and I will travel to Arizona to see her",
    body: "Nicole is absolutely amazing, she put in my hair extensions better than I could've imagined. My hair looks amazing. I am extremely picky about my hair and now I will never go to anybody else. I live in Hawaii and I will travel to Arizona to get this done by her, this is how good she is. Thank you Nicole!!!! You are fantastic!",
    name: "Jennifer Hughes",
  },
  {
    headline: "Niki showed me how to embrace my curly hair",
    body: "I have never gotten a compliment about my hair until I met Niki — the color — the curl — love it!!! Niki is very knowledgeable — shares it & makes an impact! Don't forget to pick up some of her customized conditioner with color — enhances and prolongs your color — thanks Niki — you are brilliant!",
    name: "Ann Sherman",
  },
  {
    headline: "Highly recommend if you have curly hair",
    body: "I have curly hair and have had other “curly cuts” and “curly lessons” before – thought I knew most of the tips. I needed to find someone new and closer to me. I stumbled on to Niki and am so glad I did! She taught me some easy tricks that I hadn't heard before that work so well and are so easy. I am a month out from my cut with Niki and my hair still behaves and gives me little trouble. Looking forward to my next cut with Niki….but at the rate I am going I guess this cut is going to last a while! Would highly recommend her if you have curly hair.",
    name: "Susan Furlong",
  },
];

function Review({ r }: { r: (typeof reviews)[number] }) {
  return (
    <div>
      <div className="flex flex-col items-start justify-start gap-x-4 gap-y-1">
        <h2 className="text-lg font-bold text-ink/80">{r.headline}</h2>
        <div className="flex shrink-0 gap-0.5">
          <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
          <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
          <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
          <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
          <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
        </div>
      </div>
      <p className="mt-3 text-sm text-ink/70">
        {r.body}
        {r.name && <span className="font-semibold"> &mdash; {r.name}</span>}
      </p>
    </div>
  );
}

// Rows alternate between one full-width review and a pair of two side by side.
const rows: (typeof reviews)[number][][] = [];
let i = 0;
let pair = false;
while (i < reviews.length) {
  const size = pair ? 2 : 1;
  rows.push(reviews.slice(i, i + size));
  i += size;
  pair = !pair;
}

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Testimonials", path: "/about/testimonials" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hairSalonReviewSchema(reviews)) }}
      />
      <PageHeader title="Xtend Yourself Reviews & Testimonials" />

      <div>
        {rows.map((row, i) => (
          <section key={i} className={i % 2 === 0 ? "bg-white" : "bg-zinc-100"}>
            <div
              className={`mx-auto max-w-5xl px-6 py-10 ${row.length === 2 ? "grid gap-10 sm:grid-cols-2" : "max-w-3xl"}`}
            >
              {row.map((r) => (
                <Review key={r.headline} r={r} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
