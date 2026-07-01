# Contributing

## Branch Strategy

- `prod` - Production environment
- `dev` - Development environment

**Workflow:**
1. Create feature branch from `dev`
2. Make changes and test locally
3. Submit PR to `dev`
4. After approval, merge to `prod` for production

## Local Development

```bash
npm install
npm run dev
# → http://localhost:8787
```

## Code Standards

- Use semantic HTML5
- CSS: Use CSS custom properties, mobile-first design
- JavaScript: Modern ES6+, handle errors
- Workers: Return Response objects, set proper headers

## Pull Request

**Before submitting:**
- Test locally with `npm run dev`
- No console errors
- Check responsive design
- Verify accessibility

**PR Description:**
- What changed and why
- How you tested it
- Screenshots for UI changes

## Common Issues

**Port in use:**
```bash
npm run dev -- --port 8788
```

**Authentication:**
```bash
wrangler logout
wrangler login
```

## Resources

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)
