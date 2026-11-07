import type { Metadata } from "next";

import { AuthAwareSiteHeader } from "@/components/auth-aware-site-header";
import { SiteFooter } from "@/components/site-footer";
import { SupportEmailLink } from "@/components/support-email-link";
import { DISCLAIMER_INFO_TOOL } from "@/lib/disclaimers";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing your use of Laive Health. Eligibility, acceptable use, account responsibilities, intellectual property, and limitation of liability.",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms", title: "Terms of Service — Laive Health" },
};

const acceptableUse = [
  "enter data on behalf of another person without their knowledge and consent",
  "attempt to access another user's account or data",
  "attempt to disrupt, probe, or reverse engineer the service",
  "use automated means to extract data from the service",
  "use the service in any unlawful way",
];

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AuthAwareSiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-12 md:py-16">
        <header className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">
            Last updated: 27 May 2026
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Terms of Service
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            These terms are the agreement between you and Laive Health. Laive
            Health is an information tool. You must be 18 or over to use it.
            You are responsible for the values you enter and for keeping your
            account secure.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            1. Acceptance Of These Terms
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            By creating an account or using Laive Health, you agree to these
            terms. If you do not agree, do not use the service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            2. Eligibility
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            You must be 18 or over to use Laive Health. By using the service
            you confirm that you are 18 or over. Laive Health is not intended
            for anyone under 18.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            3. Information Tool
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            {DISCLAIMER_INFO_TOOL}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            4. Acceptable Use
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            You agree to use Laive Health only for its intended purpose and only
            for your own data. You agree not to:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            {acceptableUse.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health applies a limit of 20 tests per user per day. This limit
            supports fair and secure use.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            5. Accounts
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            You create an account using your email address and a one-time
            passcode. You are responsible for keeping access to your email
            secure, since this controls access to your account.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            You are responsible for the accuracy of the values you enter.
            Laive Health scores the data you provide. Inaccurate entries produce
            inaccurate scores.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            6. Subscriptions And Billing
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health is free to use during the beta. Paid subscriptions are
            planned, but payments are not part of this version of the product.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Pricing, billing, cancellation, and refund terms will be added
            before any paid subscription launches.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            7. Intellectual Property
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health, including its software, design, scoring methodology,
            content, and branding, is owned by the Laive Health project owner
            or its licensors. These terms do not transfer any ownership to you.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            You may use Laive Health for your own personal use. You may not copy,
            resell, or redistribute any part of the service.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            The blood test data you enter remains yours. By entering it, you
            grant the permission needed to store and process it so the service
            can function, as described in the Privacy Policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            8. Limitation Of Liability
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health is provided on an &quot;as is&quot; and &quot;as
            available&quot; basis. To the extent permitted by law, the Laive
            Health project owner does not warrant that the service will be
            uninterrupted, error-free, or suitable for any particular purpose.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            To the fullest extent permitted by law, the Laive Health project owner is
            not liable for any decision you make based on the service, or for
            any loss arising from your use of it.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Nothing in these terms limits or excludes liability that cannot be
            limited or excluded by law, including liability for death or
            personal injury caused by negligence, or for fraud.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            9. Termination
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            You may stop using Laive Health at any time. Account deletion is
            planned, and until it is live you can email <SupportEmailLink /> to
            request account deletion.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            You can also make a manual delete-my-data request at any time during
            beta. The Privacy Policy explains what this covers.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Access may be suspended or ended if you breach these terms, if your
            use creates a security or legal risk, or if the service is
            discontinued. Where reasonable, notice will be given.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            10. Changes To These Terms
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            These terms may be updated as the product develops, for example when
            paid subscriptions launch. The date at the top of this page shows
            when they were last updated. Continued use of Laive Health after a
            change means you accept the updated terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            11. Governing Law
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            These terms are governed by the law of England and Wales. The courts
            of England and Wales have exclusive jurisdiction over any dispute
            arising from them.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
