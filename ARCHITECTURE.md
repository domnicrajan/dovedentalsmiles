# Architecture & Request Flow

## Overview

This template uses **Cloudflare Workers with Workers Sites** to serve static assets from the edge. Static files are stored in Workers KV and served globally from 300+ Cloudflare data centers.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         USER REQUEST                         │
│                    https://example.com/                      │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   CLOUDFLARE EDGE                            │
│              (300+ locations worldwide)                      │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                  CLOUDFLARE WORKER                           │
│                   (src/index.js)                             │
│                                                              │
│  • Receives request                                          │
│  • Imports __STATIC_CONTENT_MANIFEST                         │
│  • Calls getAssetFromKV()                                    │
│  • Maps "/" to "/index.html"                                 │
│  • Adds security headers                                     │
│  • Returns Response                                          │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    WORKERS KV STORAGE                        │
│                   (public/ directory)                        │
│                                                              │
│  /index.html          → HTML content                         │
│  /css/styles.css      → Stylesheet                           │
│  /js/main.js          → JavaScript                           │
│  /images/logo.svg     → Logo image                           │
│  /robots.txt          → SEO                                  │
│  /sitemap.xml         → Sitemap                              │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    RESPONSE TO USER                          │
│                                                              │
│  • Content from KV                                           │
│  • Security headers applied                                  │
│  • Cache-Control headers                                     │
│  • HTTP 200 OK                                               │
└─────────────────────────────────────────────────────────────┘
```

## Request Flow

### 1. User Makes Request
```
GET https://your-site.workers.dev/
```

### 2. Request Hits Cloudflare Edge
- Routed to nearest Cloudflare data center
- Sub-10ms latency globally
- DDoS protection applied

### 3. Worker Executes (src/index.js)

**Code Flow:**
```javascript
export default {
  async fetch(request, env, ctx) {
    // 1. Import manifest
    const manifest = JSON.parse(__STATIC_CONTENT_MANIFEST);

    // 2. Get asset from KV
    const response = await getAssetFromKV({
      request,
      waitUntil: ctx.waitUntil.bind(ctx),
    }, {
      ASSET_NAMESPACE: env.__STATIC_CONTENT,
      ASSET_MANIFEST: manifest,
      mapRequestToAsset: (req) => {
        const url = new URL(req.url);
        // Map "/" to "/index.html"
        if (url.pathname === '/') {
          url.pathname = '/index.html';
        }
        return new Request(url, req);
      }
    });

    // 3. Add security headers
    return addHeaders(response);
  }
}
```

### 4. KV Lookup
- Worker queries Workers KV for asset key
- KV returns file content (HTML, CSS, JS, images)
- Extremely fast (single-digit millisecond latency)

### 5. Response Returned
- Content-Type header set automatically
- Security headers added:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `X-XSS-Protection: 1; mode=block`
  - `Referrer-Policy: strict-origin-when-cross-origin`
- Cache-Control headers:
  - Browser cache: 1 hour (3600s)
  - Edge cache: 24 hours (86400s)

## Performance Characteristics

| Metric | Value | Notes |
|--------|-------|-------|
| **First request** | ~50ms | Cold start + KV lookup |
| **Edge cache hit** | ~20ms | Cached at edge, no KV lookup |
| **Browser cache hit** | ~5ms | Served from browser cache |
| **Global latency** | <50ms | 300+ edge locations |
| **Worker CPU time** | <5ms | Minimal processing |

## Caching Strategy

### Browser Caching
```javascript
cacheControl: {
  browserTTL: 3600,  // 1 hour
}
```
- Assets cached in user's browser for 1 hour
- Reduces requests to Cloudflare edge
- Configurable in `src/index.js`

### Edge Caching
```javascript
cacheControl: {
  edgeTTL: 86400,  // 24 hours
}
```
- Assets cached at Cloudflare edge for 24 hours
- Reduces KV lookups
- Serves cached content to all users in that region

### Cache Hierarchy
```
1. Browser Cache (1 hour)
   ↓ (if expired)
2. Cloudflare Edge Cache (24 hours)
   ↓ (if expired)
3. Workers KV Storage (permanent)
```

## Workers Sites

### What is Workers Sites?

Workers Sites automatically:
- Uploads `public/` directory to Workers KV during deployment
- Generates asset manifest for fast lookups
- Handles content-type headers
- Provides ETag support
- Compresses assets (gzip/brotli)

### Configuration (wrangler.toml)
```toml
[site]
bucket = "./public"
```

This tells Wrangler to:
1. Upload everything in `public/` to Workers KV
2. Create `__STATIC_CONTENT` KV namespace
3. Generate `__STATIC_CONTENT_MANIFEST` for asset mapping

### Asset Manifest

The manifest maps URLs to KV keys:
```json
{
  "/index.html": "index.html.abc123",
  "/css/styles.css": "css/styles.css.def456",
  "/images/logo.svg": "images/logo.svg.ghi789"
}
```

Content-based hashing ensures cache busting on updates.

## Error Handling

### 404 Not Found
```javascript
// In src/index.js
catch (error) {
  if (error.status === 404) {
    return new Response('Page not found', {
      status: 404,
      headers: { 'content-type': 'text/html' }
    });
  }
}
```

### 500 Internal Error
```javascript
catch (error) {
  console.error('Worker error:', error);
  return new Response('Internal Server Error', {
    status: 500
  });
}
```

## Security Headers

Applied to every response:

```javascript
headers.set('X-Content-Type-Options', 'nosniff');
headers.set('X-Frame-Options', 'SAMEORIGIN');
headers.set('X-XSS-Protection', '1; mode=block');
headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
```

### What They Do:
- **X-Content-Type-Options**: Prevents MIME sniffing attacks
- **X-Frame-Options**: Prevents clickjacking (allows same-origin iframes)
- **X-XSS-Protection**: Enables browser XSS filtering
- **Referrer-Policy**: Controls referrer information sent with requests

## Deployment Process

```
┌─────────────────┐
│   Push to Git   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ GitHub triggers │
│   Cloudflare    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  npm install    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ wrangler deploy │
└────────┬────────┘
         │
         ├──▶ Uploads public/ to Workers KV
         ├──▶ Generates manifest
         ├──▶ Deploys Worker code
         └──▶ Configures routes
                   │
                   ▼
         ┌─────────────────┐
         │   Site Live!    │
         └─────────────────┘
```

## Key Files

| File | Purpose |
|------|---------|
| `src/index.js` | Worker entry point, handles all requests |
| `wrangler.toml` | Configuration (worker name, routes, Workers Sites) |
| `public/` | Static files uploaded to Workers KV |
| `package.json` | Dependencies (@cloudflare/kv-asset-handler) |

## Benefits

✅ **Global Performance**: Served from 300+ edge locations
✅ **Automatic Scaling**: Handles traffic spikes automatically
✅ **DDoS Protection**: Built-in Cloudflare protection
✅ **Free SSL**: HTTPS by default
✅ **Zero Configuration**: Works out of the box
✅ **Cost Effective**: Free tier: 100,000 requests/day
✅ **Fast Deployments**: Live in seconds

## Limitations

⚠️ **File Size**: Individual files limited to 25MB
⚠️ **KV Storage**: Eventually consistent (typically <1 second)
⚠️ **CPU Time**: 10-50ms limit per request
⚠️ **No Server-Side Logic**: Static files only (unless you add custom logic)

## Customization

### Adding Custom Routes

Edit `src/index.js`:
```javascript
const url = new URL(request.url);

// Custom route
if (url.pathname === '/api/hello') {
  return new Response('Hello from Worker!', {
    headers: { 'content-type': 'text/plain' }
  });
}

// Otherwise serve static assets
return await getAssetFromKV(/*...*/);
```

### Modifying Cache Times

Edit `src/index.js`:
```javascript
cacheControl: {
  browserTTL: 7200,   // 2 hours
  edgeTTL: 172800,    // 48 hours
}
```

## Resources

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Workers Sites Docs](https://developers.cloudflare.com/workers/platform/sites/)
- [KV Storage](https://developers.cloudflare.com/kv/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)
