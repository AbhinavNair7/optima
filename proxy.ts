import type { NextRequest } from "next/server";

import { refreshSupabaseSession } from "@/lib/supabase/session";

const PROTECTED_PATH_PREFIXES = ["/dashboard", "/tests"];

export async function proxy(request: NextRequest) {
  return refreshSupabaseSession(request, PROTECTED_PATH_PREFIXES);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
