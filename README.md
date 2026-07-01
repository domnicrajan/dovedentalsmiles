# Dove Dental Smiles

Static website for Dove Dental Smiles, served via Cloudflare Workers with Workers Sites.

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Local dev server → http://localhost:8787
npm run tail      # Stream live Worker logs
```

**Note:** All deployments go through GitHub Actions — push to `dev` or `prod` branch.

## Project Structure

```
├── src/
│   └── index.js        # Worker entry point (serves static assets)
├── public/             # Static files (uploaded to Workers KV on deploy)
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── images/
├── wrangler.toml       # Cloudflare Workers configuration
└── package.json
```

## Environments

| Environment | Branch | Worker |
|---|---|---|
| Production | `prod` | `prod-dovedentalsmiles-site-dev` |
| Development | `dev` | `dev-dovedentalsmiles-site-dev` |

## Required GitHub Secrets

- `CLOUDFLARE_API_TOKEN` — API token with Workers and KV permissions
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID
- `SNYK_TOKEN` — Snyk API token
