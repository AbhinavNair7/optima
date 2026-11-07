"use client";

import { useEffect, useRef } from "react";
import posthog from "posthog-js";

export function PageEvent({ event }: { event: string }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    posthog.capture(event);
  }, [event]);

  return null;
}
