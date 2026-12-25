"use client";

import { useLang } from "./LangProvider";
import SiteNav from "./SiteNav";
import MarketingHero from "./MarketingHero";
import TrustStrip from "./TrustStrip";
import ModuleBento from "./ModuleBento";
import AppShowcase from "./AppShowcase";
import PaymentShowcase from "./PaymentShowcase";
import PaymentCompare from "./PaymentCompare";
import ThemeShowcase from "./ThemeShowcase";
import MultiSite from "./MultiSite";
import NewsSection from "./NewsSection";
import MarketingFaq from "./MarketingFaq";
import Pricing from "./Pricing";
import ReviewsShowcase from "./ReviewsShowcase";
import TestimonialCta from "./TestimonialCta";
import SiteFooter from "./SiteFooter";

export default function LandingPage() {
  const { copy, lang, setLang } = useLang();

  return (
    <div className="bg-paper">
      <SiteNav copy={copy} lang={lang} onLangChange={setLang} />
      <main>
        <MarketingHero copy={copy} />
        <TrustStrip copy={copy} />
        <ModuleBento copy={copy} />
        <PaymentShowcase copy={copy} />
        <PaymentCompare copy={copy} />
        <AppShowcase copy={copy} />
        <ThemeShowcase copy={copy} />
        <MultiSite copy={copy} />
        <NewsSection />
        <MarketingFaq />
        <Pricing copy={copy} />
        <ReviewsShowcase copy={copy} />
        <TestimonialCta copy={copy} />
      </main>
      <SiteFooter copy={copy} />
    </div>
  );
}
