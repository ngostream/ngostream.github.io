import type { APIRoute } from "astro";

import { getAssetPath } from "@/utils/withBase";

const getRobotsTxt = (sitemapURL: URL) => `
# Opt out of model training while allowing search engines to read noindex.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
User-agent: Meta-ExternalAgent
User-agent: Bytespider
Disallow: /

User-agent: *
Allow: /

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL(getAssetPath("sitemap-index.xml"), site);
  return new Response(getRobotsTxt(sitemapURL));
};
