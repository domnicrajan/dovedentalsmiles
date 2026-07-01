# Cloudflare Workers Static Site Template

A production-ready template for building static websites on Cloudflare Workers with Workers Sites.

## Quick Start

```bash
# Install dependencies
npm install

# Run setup script (configure project name)
npm run setup

# Start local dev server
npm run dev
# → http://localhost:8787
```

## URLs

| Environment | Branch | URL |
|---|---|---|
| Production | `prod` | `prod-cloudflare-worker-static-site.your-subdomain.workers.dev` |
| Development | `dev` | `dev-cloudflare-worker-static-site.your-subdomain.workers.dev` |

## Commands

- `npm run setup` - Interactive setup (configure project name)
- `npm run dev` - Local development server
- `npm run tail` - Stream live Worker logs

**Note:** Local deployments are disabled. All deployments go through GitHub Actions.

## Deployment

Deployments are handled via **GitHub Actions** (`.github/workflows/deploy.yml`).
Pushing to `prod` or `dev` triggers automatic deployment.

### Required GitHub Secrets

- `CLOUDFLARE_API_TOKEN` - API token with Workers and KV permissions
- `CLOUDFLARE_ACCOUNT_ID` - Cloudflare account ID
- `SNYK_TOKEN` - Snyk API token (for security scanning)

## Project Structure

```
├── src/
│   └── index.js          # Worker entry point
├── public/               # Static assets (served by Worker)
│   ├── css/
│   ├── js/
│   ├── images/
│   └── index.html
├── wrangler.toml         # Cloudflare configuration
└── package.json
```

## How It Works

1. Static files in `public/` are uploaded to Workers KV storage
2. Worker (`src/index.js`) serves these assets from the edge
3. Includes security headers, caching, and error handling

## Configuration

Edit `wrangler.toml` to customize:
- Worker name: `cloudflare-worker-static-site`
- Environment settings (prod/dev)
- Custom domains (add routes)

## Customization

**Quick setup (recommended):**
```bash
npm run setup
```
This interactive script will update `package.json` and `wrangler.toml` with your project name.

**Manual customization:**
1. Update content in `public/index.html`
2. Change colors in `public/css/styles.css` (CSS variables in `:root`)
3. Replace logo in `public/images/logo.svg`
4. Update `wrangler.toml` worker name
5. Update `package.json` name and description

## Prerequisites

- Node.js 16.17.0+
- Cloudflare account
- Wrangler CLI (installed via npm)

## Documentation

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Workers Sites Docs](https://developers.cloudflare.com/workers/platform/sites/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)

## Features

- Cloudflare Workers edge computing
- Workers Sites for static asset serving
- Security headers (CSP, X-Frame-Options, etc.)
- GitHub Actions CI/CD with environment-specific deployments
- Snyk security scanning
- Responsive design
- SEO optimized (meta tags, sitemap, robots.txt)
- Production-ready with error handling

## License

See LICENSE file for details.
