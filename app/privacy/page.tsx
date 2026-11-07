import type { Metadata } from "next";

import { AuthAwareSiteHeader } from "@/components/auth-aware-site-header";
import { SiteFooter } from "@/components/site-footer";
import { SupportEmailLink } from "@/components/support-email-link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Laive Health collects, stores, and protects your account and blood test data under UK GDPR. No advertising, no data sales, special category protection.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy Policy — Laive Health" },
};

const collectedData = [
  "Account data: your email address, used to create and sign in to your account.",
  "Health data: the dates of your blood tests, and the marker values and units you enter for each test.",
  "Technical data: session cookies needed to keep you signed in, and anonymous usage statistics.",
];

const notCollectedData = [
  "your name",
  "date of birth",
  "NHS number",
  "payment card details",
  "uploaded lab reports or documents",
  "location data",
  "advertising identifiers",
];

const processors = [
  "Supabase provides the database and authentication. Your account and health data is stored there in the configured project region.",
  "Vercel provides application hosting.",
  "Vercel Analytics provides anonymous usage statistics. It does not identify individual users.",
];

const securityMeasures = [
  "All traffic is served over HTTPS.",
  "The database uses row-level security so that you can only access your own records.",
  "Security headers are applied at the application level.",
  "Entered values pass plausibility validation to catch obvious errors.",
  "A limit of 20 tests per user per day reduces the risk of abuse.",
];

const rights = [
  "access the personal data held about you",
  "ask for inaccurate data to be corrected",
  "ask for your data to be deleted",
  "restrict or object to certain processing",
  "receive your data in a portable format",
  "withdraw consent for processing of your health data",
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AuthAwareSiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-12 md:py-16">
        <header className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">
            Last updated: 27 May 2026
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            This policy explains what Laive Health does with your data. Laive
            Health stores your email address, the dates of your blood tests, and
            the marker values you enter. Blood test data is sensitive, so the
            law treats it with extra protection and so does Laive Health.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            1. Who We Are
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health is currently in beta. Formal legal entity, registered
            address, and ICO registration details will be added before wider
            distribution.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            For privacy questions or data requests, email{" "}
            <SupportEmailLink />.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            2. What Data We Collect
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            {collectedData.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-muted-foreground">
            Your blood test data is special category health data under the UK
            General Data Protection Regulation. This category receives a higher
            level of protection in law.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health does not collect {notCollectedData.join(", ")} in this
            version of the product.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            3. How We Use Your Data
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health uses your email to authenticate you and your blood
            test data to generate scores and context. The legal basis is
            performance of a contract with you.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health uses technical and usage data to maintain, debug, and
            protect the service. The legal basis is legitimate interest in a
            secure and functioning product.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Because your blood test data is special category data, Laive Health
            also
            relies on your explicit consent. You can withdraw this consent by
            deleting your data or asking for it to be deleted.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            4. Who Processes Your Data
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            {processors.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health does not sell your data and does not share it for
            advertising.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            5. How Long We Keep Your Data
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health keeps your account and health data for as long as your
            account is active.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            You can delete individual blood tests at any time from within the
            app. A deleted test is removed from your records and no longer
            contributes to any score.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Full account deletion is planned before the paid version launches.
            Until that feature is live, email <SupportEmailLink /> to request
            account deletion.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            6. Cookies
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Session cookies keep you signed in. These are necessary for the
            service to work.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Vercel Analytics uses privacy-focused, anonymous measurement and
            does not track you across other sites.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health does not use advertising or cross-site tracking cookies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            7. Security
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            {securityMeasures.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-muted-foreground">
            No system is perfectly secure, but these measures are designed to
            protect special category data appropriately.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            8. Your Rights
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Under UK data protection law you have the right to:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            {rights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-muted-foreground">
            A data export tool is planned before the paid version launches.
            Until then, email <SupportEmailLink /> to exercise any of these
            rights. Requests will be handled within the time limits set by law,
            normally within one month.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            You do not need to wait for the planned account deletion button to
            ask for deletion. A manual delete-my-data request can be made at any
            time during beta.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            9. Under-18s
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health is not intended for anyone under 18. Do not create an
            account or enter data if you are under 18. If an account belongs to
            a person under 18, it will be deleted.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            10. Complaints
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            If you have a concern about how Laive Health handles your data,
            email <SupportEmailLink />. You also have the right to complain to
            the Information Commissioner&apos;s Office, the UK regulator for
            data protection, at ico.org.uk.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            11. Changes To This Policy
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            This policy may be updated as the product develops, for example when
            paid subscriptions and account deletion go live. The date at the top
            of this page shows when it was last updated. Material changes will
            be communicated through the app.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
