import { onRequestPost as handleChatPost } from '../functions/api/chat.ts';
import { onRequestGet as handleChallengeGet } from '../functions/api/inquiries/challenge.ts';
import { onRequestPost as handleInquiryPost } from '../functions/api/inquiries/index.ts';
import { jsonResponse, type CloudflareEnv } from '../functions/_lib/security.ts';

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

    return env.ASSETS.fetch(request);
  },
};
