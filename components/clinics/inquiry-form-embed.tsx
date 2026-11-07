"use client";

import Script from "next/script";

type InquiryFormEmbedProps = {
  formId: string;
};

export function InquiryFormEmbed({ formId }: InquiryFormEmbedProps) {
  const src = `https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

  return (
    <>
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
      />
      <iframe
        data-tally-src={src}
        loading="lazy"
        width="100%"
        height="600"
        title="Clinic partnership inquiry"
        className="block w-full"
      />
    </>
  );
}
