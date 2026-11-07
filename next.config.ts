import type { NextConfig } from "next";

function getSupabaseSource() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!supabaseUrl) {
    return "https://*.supabase.co";
  }

  try {
    return new URL(supabaseUrl).origin;
  } catch {
    return "https://*.supabase.co";
  }
}

const supabaseSource = getSupabaseSource();
const vercelSources = ["https://*.vercel.app", "https://vercel.live", "https://va.vercel-scripts.com"];
const postHogSources = ["https://us.i.posthog.com", "https://us-assets.i.posthog.com"];
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  `connect-src 'self' ${supabaseSource} wss://*.supabase.co ${vercelSources.join(" ")} ${postHogSources.join(" ")}`,
  `img-src 'self' data: blob: ${supabaseSource}`,
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${vercelSources.join(" ")} ${postHogSources.join(" ")}`,
  "worker-src 'self' blob:",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
