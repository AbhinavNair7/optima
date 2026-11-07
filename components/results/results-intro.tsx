"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const STORAGE_KEY = "laive:results-intro-dismissed";

let listeners: Array<() => void> = [];

function subscribe(onChange: () => void) {
  listeners.push(onChange);
  return () => {
    listeners = listeners.filter((listener) => listener !== onChange);
  };
}

function isDismissed() {
  return localStorage.getItem(STORAGE_KEY) === "1";
}

// Render nothing during SSR and first hydration so there is no mismatch; the
// real value is read on the client right after hydration.
function isDismissedServer() {
  return true;
}

function dismiss() {
  localStorage.setItem(STORAGE_KEY, "1");
  for (const listener of listeners) listener();
}

export function ResultsIntro() {
  const dismissed = useSyncExternalStore(
    subscribe,
    isDismissed,
    isDismissedServer,
  );

  if (dismissed) return null;

  return (
    <Card size="sm" className="bg-[var(--surface-sunken)]">
      <CardHeader>
        <CardTitle>How to read your scores</CardTitle>
        <CardAction>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Dismiss"
            onClick={dismiss}
          >
            <X className="size-4 text-muted-foreground" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-2 text-sm leading-6 text-muted-foreground">
        <p>
          Each score runs 0 to 100. It shows how close your markers sit to their
          optimal range, not a grade or a percentile.
        </p>
        <p>
          Optimal is not the same as normal. Normal ranges flag illness. Optimal
          ranges come from evidence on where a marker sits for a specific goal.
        </p>
        <Link
          href="/methodology"
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
        >
          See the full methodology
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
