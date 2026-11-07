import { NextResponse } from "next/server";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const devEnabled =
    process.env.NODE_ENV !== "production" &&
    process.env.DEV_LOGIN_ENABLED === "true";

  if (!devEnabled) {
    return new NextResponse(null, { status: 404 });
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: process.env.DEV_TEST_EMAIL!,
    password: process.env.DEV_TEST_PASSWORD!,
  });

  if (error) {
    return new NextResponse(`Dev login failed: ${error.message}`, {
      status: 500,
    });
  }

  return NextResponse.redirect(new URL("/", request.url));
}
