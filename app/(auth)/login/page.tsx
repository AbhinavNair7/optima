import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginForm } from "@/components/auth/login-form";
import { LandingClusterRings } from "@/components/landing/landing-cluster-rings";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "Sign in to Laive Health with a one-time email code. Free during beta.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader variant="login" />

      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 md:grid-cols-[minmax(0,1fr)_minmax(22rem,25rem)] md:items-center md:gap-16 md:py-20">
          <div className="order-2 space-y-8 md:order-1">
            <div className="max-w-2xl space-y-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Free during beta
              </p>
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-foreground md:text-5xl">
                See where your bloodwork should be.
              </h1>
              <p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
                Every marker scored against an optimal range. Sign in to read
                yours.
              </p>
            </div>

            <div className="hidden w-full max-w-xl md:block">
              <LandingClusterRings />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <Card className="mx-auto w-full max-w-sm border-border bg-card shadow-[var(--card-shadow)] md:max-w-none">
              <CardHeader className="space-y-2">
                <CardTitle className="text-2xl tracking-tight">
                  Continue with email
                </CardTitle>
                <CardDescription className="text-sm leading-6">
                  Start or return to your account with a 6-digit code.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm />
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
