import { SiteHeader } from "@/components/site-header";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function AuthAwareSiteHeader() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return (
      <SiteHeader
        variant="app"
        email={user.email ?? "Signed in"}
        tallyUrl={process.env.NEXT_PUBLIC_TALLY_FORM_URL}
      />
    );
  }

  return <SiteHeader variant="public" />;
}
