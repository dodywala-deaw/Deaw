import { onRequestPost as handleChatPost } from '../functions/api/chat.ts';
import { onRequestGet as handleChallengeGet } from '../functions/api/inquiries/challenge.ts';
import { onRequestPost as handleInquiryPost } from '../functions/api/inquiries/index.ts';
import { jsonResponse, type CloudflareEnv } from '../functions/_lib/security.ts';
import {
  buildRobotsTxt,
  buildSitemapXml,
  getSafeOrigin,
  injectDynamicSeoMeta,
} from '../shared/seo.ts';

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnv extends CloudflareEnv {
  ASSETS: AssetsBinding;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;
    const method = request.method.toUpperCase();
    const origin = getSafeOrigin(
      request.url,
      request.headers.get('x-forwarded-proto'),
      request.headers.get('x-forwarded-host'),
    );

    if (pathname === '/robots.txt' && (method === 'GET' || method === 'HEAD')) {
      const body = buildRobotsTxt(origin);
      return new Response(method === 'HEAD' ? null : body, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }

    if (pathname === '/sitemap.xml' && (method === 'GET' || method === 'HEAD')) {
      if (!origin) {
        return jsonResponse({ error: 'Unable to determine sitemap origin.' }, 400);
      }
      const body = buildSitemapXml(origin);
      return new Response(method === 'HEAD' ? null : body, {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }

    if (pathname === '/api/chat') {
      if (method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed.' }, 405, { Allow: 'POST' });
      }
      return handleChatPost({ request, env });
    }

    if (pathname === '/api/inquiries/challenge') {
      if (method !== 'GET') {
        return jsonResponse({ error: 'Method not allowed.' }, 405, { Allow: 'GET' });
      }
      return handleChallengeGet({ request, env });
    }

    if (pathname === '/api/inquiries') {
      if (method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed.' }, 405, { Allow: 'POST' });
      }
      return handleInquiryPost({ request, env });
    }

    if (pathname.startsWith('/api/')) {
      return jsonResponse({ error: 'Not found.' }, 404);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get('content-type') || '';
    if (method === 'GET' && origin && contentType.includes('text/html')) {
      const html = await assetResponse.text();
      const headers = new Headers(assetResponse.headers);
      headers.delete('content-length');
      headers.set('X-Content-Type-Options', 'nosniff');
      return new Response(injectDynamicSeoMeta(html, origin), {
        status: assetResponse.status,
        headers,
      });
    }

    return assetResponse;
  },
};
