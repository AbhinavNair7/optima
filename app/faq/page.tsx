import type { Metadata } from "next";
import Link from "next/link";

import { AuthAwareSiteHeader } from "@/components/auth-aware-site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { HOME_FAQ } from "@/lib/seo/faq";
import {
  breadcrumbSchema,
  faqSchema,
  medicalWebPageSchema,
} from "@/lib/seo/structured-data";

const FAQ_DESCRIPTION =
  "Answers to common questions about Laive Health. What it is, how scoring works, what the four clusters cover, which biomarkers are tracked, and how your data is protected.";

export const metadata: Metadata = {
  title: "FAQ — Common questions about Laive Health",
  description: FAQ_DESCRIPTION,
  alternates: { canonical: "/faq" },
  openGraph: {
    url: "/faq",
    title: "FAQ — Common questions about Laive Health",
    description: FAQ_DESCRIPTION,
  },
  twitter: {
    title: "FAQ — Common questions about Laive Health",
    description: FAQ_DESCRIPTION,
  },
};

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd
        id="ld-faq"
        data={[
          medicalWebPageSchema({
            path: "/faq",
            title: "FAQ — Common questions about Laive Health",
            description: FAQ_DESCRIPTION,
          }),
          faqSchema(HOME_FAQ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
      <AuthAwareSiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-12 md:py-16">
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Frequently asked questions
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            Short answers to the questions that come up most. For the full
            scoring rules, read the{" "}
            <Link
              href="/methodology"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              methodology
            </Link>
            .
          </p>
        </header>

        <dl className="divide-y divide-border border-y border-border">
          {HOME_FAQ.map((faq) => (
            <div key={faq.question} className="py-7 md:py-8">
              <dt className="text-lg font-semibold tracking-tight text-foreground">
                {faq.question}
              </dt>
              <dd className="mt-3 text-sm leading-7 text-muted-foreground md:text-base md:leading-7">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </main>
      <SiteFooter />
    </div>
  );
}
