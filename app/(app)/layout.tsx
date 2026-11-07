import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PostHogIdentify } from "@/components/analytics/posthog-identify";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader
        variant="app"
        email={user.email ?? "Signed in"}
        tallyUrl={process.env.NEXT_PUBLIC_TALLY_FORM_URL}
      />
      <PostHogIdentify userId={user.id} />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  );
}
