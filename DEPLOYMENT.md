# Deployment Guide

## GitHub Actions Setup

Deployments are handled automatically via GitHub Actions. The workflow is defined in `.github/workflows/deploy.yml`.

### How It Works

1. Push to `prod` or `dev` branch triggers the workflow
2. GitHub Actions checks out the code and installs dependencies
3. Runs `npx wrangler deploy --env prod` or `--env dev` based on branch
4. Uploads `public/` to Workers KV
5. Deploys Worker from `src/index.js`
6. Site live at Workers URL

### Branch Configuration

| Environment | Branch | Worker Name |
|---|---|---|
| Production | `prod` | `prod-<worker-name>` |
| Development | `dev` | `dev-<worker-name>` |

### Required GitHub Secrets

Set these in your repository under **Settings** → **Secrets and variables** → **Actions**:

| Secret | Description |
|---|---|
| `CLOUDFLARE_API_TOKEN` | API token with Workers and KV permissions |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID |
| `SNYK_TOKEN` | Snyk API token (for security scanning) |

### Creating a Cloudflare API Token

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/profile/api-tokens)
2. Click **Create Token**
3. Use the **Edit Cloudflare Workers** template
4. Ensure it has permissions for Workers Scripts and Workers KV Storage
5. Copy the token and add it as a GitHub secret

## Manual Deployment

Local deployments are disabled. Running `npm run deploy` will show an error directing you to use GitHub Actions.

To deploy, push your changes to the appropriate branch:

```bash
# Deploy to dev
git push origin dev

# Deploy to prod
git push origin prod
```

You can also trigger a deployment manually from the **Actions** tab in GitHub using the `workflow_dispatch` trigger.

## Snyk Security Scanning

The `.github/workflows/snyk-scan.yml` workflow runs Snyk security scans on pushes and PRs to `prod` and `dev` branches.

**Setup:** Update the `applicationId` in `snyk-scan.yml` with your application's Snyk ID.

## Custom Domain (Optional)

To add a custom domain:

1. Go to **Workers & Pages** → Your site → **Custom Domains**
2. Click **Set up a custom domain**
3. Enter your domain (e.g., `example.com`)
4. Follow DNS setup instructions

Or add to `wrangler.toml`:
```toml
[env.prod]
routes = [
  { pattern = "example.com/*", zone_name = "example.com" }
]
```

## Troubleshooting

**GitHub Actions deploy fails:**
- Verify `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets are set
- Check the API token has correct permissions (Workers Scripts, Workers KV Storage)
- Check Node.js version compatibility
- Review workflow logs in the Actions tab

**Site not updating:**
- Check deployment status in GitHub Actions
- Clear browser cache
- Wait 1-2 minutes for propagation

**Wrangler errors:**
- Verify `wrangler.toml` syntax
- Ensure worker names are unique in your Cloudflare account

## Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)
