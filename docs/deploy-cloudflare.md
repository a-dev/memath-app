# Deploy to Cloudflare

The [CI workflow](../.github/workflows/ci.yml) builds the site and deploys `dist/` to the
`memath-app` Worker. A push to `main` or a manual run on `main` deploys after the checks pass.
Pull requests run the checks. The deploy job rejects legal pages with `[TODO` markers.

## Configure deployment

1. Create the `cloudflare` environment in GitHub Actions.
2. Add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as environment secrets.
3. Restrict the token to the target account and grant **Workers Scripts: Edit**.
4. Set `memath.app` and `www.memath.app` as custom domains in Cloudflare. Redirect `www` to
   `https://memath.app` and preserve the path and query string.

Keep the domain on auto-renew. The Worker serves static assets and routes requests according to
`wrangler.jsonc`.

## Check a deployment

```sh
bun run build
bun run deploy:check
bun run preview:cloudflare
```

Check the homepage, Help page, Support page, and legal pages in each language. A request to
`/help/` must redirect to `/help`. An unknown path must return the custom 404 page with status 404.
