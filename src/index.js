/**
 * Cloudflare Worker for Allergan Aesthetics Static Site
 *
 * This worker uses Workers Sites (KV assets) in production
 * and serves files directly from public/ in local development
 */

import { getAssetFromKV } from '@cloudflare/kv-asset-handler';
import manifestJSON from '__STATIC_CONTENT_MANIFEST';

const assetManifest = JSON.parse(manifestJSON);

export default {
  async fetch(request, env, ctx) {
    try {
      // Serve static assets using Workers Sites
      return await handleRequest(request, env, ctx);
    } catch (error) {
      return handleError(error);
    }
  },
};

/**
 * Handle incoming requests
 */
async function handleRequest(request, env, ctx) {
  try {
    // Use Workers Sites to get assets from KV
    const response = await getAssetFromKV(
      {
        request,
        waitUntil: ctx.waitUntil.bind(ctx),
      },
      {
        // Pass the manifest for asset lookup
        ASSET_NAMESPACE: env.__STATIC_CONTENT,
        ASSET_MANIFEST: assetManifest,

        // Cache configuration
        cacheControl: {
          browserTTL: 3600,  // 1 hour browser cache
          edgeTTL: 86400,    // 24 hours edge cache
          bypassCache: false,
        },

        // Map requests to assets
        mapRequestToAsset: (req) => {
          const url = new URL(req.url);

          // Serve index.html for root path
          if (url.pathname === '/' || url.pathname === '') {
            url.pathname = '/index.html';
          }

          return new Request(url.toString(), req);
        },
      }
    );

    // Add security and caching headers
    return addHeaders(response);

  } catch (error) {
    // Handle 404 errors
    if (error.status === 404 ||  error.message?.includes('KV namespace')) {
      return new Response('Page not found', {
        status: 404,
        headers: {
          'content-type': 'text/html;charset=UTF-8',
        },
      });
    }

    throw error;
  }
}

/**
 * Add security and performance headers
 */
function addHeaders(response) {
  const headers = new Headers(response.headers);

  // Security headers
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('X-XSS-Protection', '1; mode=block');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

/**
 * Handle errors
 */
function handleError(error) {
  console.error('Worker error:', error);

  return new Response('Internal Server Error', {
    status: 500,
    headers: {
      'content-type': 'text/plain',
    },
  });
}
