"use client";

import posthog from "posthog-js";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function FeedbackLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => posthog.capture("feedback_opened")}
      className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
    >
      Feedback
    </a>
  );
}
