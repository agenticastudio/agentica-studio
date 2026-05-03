import { notFound } from "next/navigation";
import { getCopy, SECTION_IDS } from "@/lib/copy";
import { isLocale } from "@/lib/locale";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Method } from "@/components/sections/Method";
import { NoPortfolio } from "@/components/sections/NoPortfolio";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";

type Params = { locale: string };

export default async function Home({ params }: { params: Promise<Params> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = getCopy(raw);
  const ids = SECTION_IDS[raw];

  return (
    <>
      <Hero copy={copy} heroId={ids.hero} locale={raw} />
      <About copy={copy} aboutId={ids.about} locale={raw} />
      <Method copy={copy} processId={ids.process} locale={raw} />
      <NoPortfolio copy={copy} absenceId={ids.absence} />
      <Pricing
        copy={copy}
        pricingId={ids.pricing}
        contactHref={`#${ids.contact}`}
        ctaLabel={copy.homepage.pricing.cta_label}
      />
      <Contact copy={copy} contactId={ids.contact} />
    </>
  );
}
