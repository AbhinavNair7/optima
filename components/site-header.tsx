import Link from "next/link";

import { signOut } from "@/lib/actions/sign-out";
import { Button, buttonVariants } from "@/components/ui/button";
import { FeedbackLink } from "@/components/feedback-link";

type SiteHeaderProps =
  | {
      variant: "public";
      email?: never;
      tallyUrl?: never;
    }
  | {
      variant: "login";
      email?: never;
      tallyUrl?: never;
    }
  | {
      variant: "app";
      email: string;
      tallyUrl?: string;
    };

export function SiteHeader({ variant, email, tallyUrl }: SiteHeaderProps) {
  const brandHref = variant === "app" ? "/dashboard" : "/";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur">

      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link
          href={brandHref}
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
        >
          <span
            aria-hidden="true"
            className="inline-block size-1.5 rounded-full bg-primary"
          />
          Optima
        </Link>

        {variant === "public" ? (
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/clinics"
              className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 sm:inline"
            >
              For clinics
            </Link>
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            >
              Sign in
            </Link>
            <Link href="/login" className={buttonVariants({ size: "sm" })}>
              Try it free
            </Link>
          </div>
        ) : null}

        {variant === "app" ? (
          <div className="flex min-w-0 items-center gap-3">
            <p className="hidden max-w-[18rem] truncate text-sm text-muted-foreground sm:block">
              {email}
            </p>
            {tallyUrl ? <FeedbackLink url={tallyUrl} /> : null}
            <form action={signOut}>
              <Button type="submit" variant="outline" size="sm">
                Sign out
              </Button>
            </form>
          </div>
        ) : null}
      </div>
    </header>
  );
}
