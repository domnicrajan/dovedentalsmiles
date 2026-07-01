# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static site template for Cloudflare Workers with Workers Sites. Uses Workers KV to serve static assets from `public/` directory.

## Commands

```bash
npm install              # Install dependencies
npm run dev             # Local dev server (http://localhost:8787)
npm run tail            # Stream live Worker logs
```

**Note:** Local deployments are disabled. All deployments go through GitHub Actions.

## Project Structure

```
├── src/
│   └── index.js        # Worker entry point (serves static assets)
├── public/             # Static files (uploaded to Workers KV)
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── images/
├── wrangler.toml       # Cloudflare Workers configuration
└── package.json
```

## Worker Architecture

**Entry Point:** `src/index.js`
- Uses `@cloudflare/kv-asset-handler` to serve static assets
- Imports `__STATIC_CONTENT_MANIFEST` for asset mapping
- Adds security headers (X-Frame-Options, X-Content-Type-Options, etc.)
- Handles 404 errors

**Key Configuration:**
- `wrangler.toml` defines Workers Sites with `bucket = "./public"`
- Static files automatically uploaded to Workers KV on deployment

## Deployment

Deployments are handled via **GitHub Actions** (`.github/workflows/deploy.yml`).
Pushing to `prod` or `dev` triggers automatic deployment.

| Environment | Branch | URL |
|---|---|---|
| Production | `prod` | `prod-<worker-name>.your-subdomain.workers.dev` |
| Development | `dev` | `dev-<worker-name>.your-subdomain.workers.dev` |

### Required GitHub Secrets
- `CLOUDFLARE_API_TOKEN` - API token with Workers and KV permissions
- `CLOUDFLARE_ACCOUNT_ID` - Cloudflare account ID

## Git Workflow

- `prod` - Production environment
- `dev` - Development environment
- Feature branches → PR to `dev` → Merge to `prod`

## Team Permissions

- `@AA-PDCOE/pdcoe-github-admins` - Admins (CODEOWNERS)
- GitHub Actions workflow manages team access

## Customization

When creating a new site from this template:
1. Update `wrangler.toml` worker name
2. Update `package.json` name/description
3. Replace content in `public/`
4. Update CSS variables in `public/css/styles.css`
5. Replace logo in `public/images/logo.svg`
