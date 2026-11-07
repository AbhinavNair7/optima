import { SUPPORT_EMAIL } from "@/lib/contact";

export function SupportEmailLink() {
  return (
    <a
      href={`mailto:${SUPPORT_EMAIL}`}
      className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
    >
      {SUPPORT_EMAIL}
    </a>
  );
}
