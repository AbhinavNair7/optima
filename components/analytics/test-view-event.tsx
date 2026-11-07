"use client";

import { Suspense, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import posthog from "posthog-js";

function Inner({ testId }: { testId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    if (searchParams.get("created") === "1") {
      posthog.capture("test_created");
      router.replace(`/tests/${testId}`);
      return;
    }

    posthog.capture("test_viewed");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testId, searchParams]);

  return null;
}

export function TestViewEvent({ testId }: { testId: string }) {
  return (
    <Suspense fallback={null}>
      <Inner testId={testId} />
    </Suspense>
  );
}
