"use client";

import { Suspense, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import posthog from "posthog-js";

function Identifier({ userId }: { userId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const welcomeFired = useRef(false);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
    posthog.identify(userId);
  }, [userId]);

  useEffect(() => {
    if (welcomeFired.current || searchParams.get("welcome") !== "1") return;
    welcomeFired.current = true;
    posthog.capture("signup_completed");
    router.replace("/dashboard");
  }, [searchParams, router]);

  return null;
}

export function PostHogIdentify({ userId }: { userId: string }) {
  return (
    <Suspense fallback={null}>
      <Identifier userId={userId} />
    </Suspense>
  );
}
