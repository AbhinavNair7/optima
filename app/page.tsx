import type { Metadata } from "next";

import { ClosingCta } from "@/components/landing/closing-cta";
import { FaqSection } from "@/components/landing/faq-section";
import { ForClinics } from "@/components/landing/for-clinics";
import { ProductTour } from "@/components/landing/product-tour";
import { ReportStory } from "@/components/landing/report-story";
import { TrustMethodology } from "@/components/landing/trust-methodology";
import { TrustStrip } from "@/components/landing/trust-strip";
import { WhoItsFor } from "@/components/landing/who-its-for";
import { WhyDifferent } from "@/components/landing/why-different";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_DESCRIPTION, SITE_DESCRIPTION_SHORT } from "@/lib/seo/site";
import {
  medicalWebPageSchema,
  softwareApplicationSchema,
} from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "Optima — Bloodwork scored against an optimal range",
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Optima — Bloodwork scored against an optimal range",
    description: SITE_DESCRIPTION_SHORT,
  },
};

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd
        id="ld-home"
        data={[
          medicalWebPageSchema({
            path: "/",
            title:
              "Optima — Bloodwork scored against an optimal range",
            description: SITE_DESCRIPTION,
          }),
          softwareApplicationSchema(),
        ]}
      />
      <SiteHeader variant="public" />
      <main className="flex-1">
        <ReportStory />
        <TrustStrip />
        <ProductTour />
        <WhyDifferent />
        <WhoItsFor />
        <ForClinics />
        <TrustMethodology />
        <FaqSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
