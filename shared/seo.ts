import { escapeHtml } from './deawConfig.ts';

const LAST_MOD = '2026-12-28';

export function getSafeOrigin(rawUrl: string, forwardedProto?: string | null, forwardedHost?: string | null): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;

    const proto = forwardedProto === 'https' || forwardedProto === 'http'
      ? `${forwardedProto}:`
      : parsed.protocol;
    const cleanHost = forwardedHost?.split(',')[0]?.trim();
    const host = cleanHost && /^[A-Za-z0-9.-]+(?::\d{1,5})?$/.test(cleanHost)
      ? cleanHost
      : parsed.host;

    return `${proto}//${host}`;
  } catch {
    return null;
  }
}

export function buildRobotsTxt(origin: string | null): string {
  const base = ['User-agent: *', 'Allow: /', 'Disallow: /api/'];
  if (origin) {
    base.push('', `Sitemap: ${origin}/sitemap.xml`);
  }
  return `${base.join('\n')}\n`;
}

export function buildSitemapXml(origin: string): string {
  const loc = escapeHtml(`${origin}/`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${loc}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

export function injectDynamicSeoMeta(html: string, origin: string | null): string {
  if (!origin) return html;
  const safeOrigin = escapeHtml(origin);
  const canonicalUrl = `${safeOrigin}/`;
  const ogImageUrl = `${safeOrigin}/og-image.png`;

  let out = html;
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${ogImageUrl}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${ogImageUrl}" />`,
  );

  const injected = `    <link rel="canonical" href="${canonicalUrl}" />\n    <meta property="og:url" content="${canonicalUrl}" />`;
  if (!out.includes('rel="canonical"')) {
    out = out.replace('</head>', `${injected}\n  </head>`);
  }

  return out;
}
