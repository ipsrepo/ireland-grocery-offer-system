# GoodBasket hosting settings

Use the project root as the Git repository. Keep both real .env files private.
Include backend/config/supabase-root.crt and both package-lock.json files.

## Vercel

The connected project `goodbasket-api` deploys changes in `backend/` from
`main`. The branch rule lives in `backend/vercel.json`. The project's Ignored
Build Step runs from `backend/` with system environment variables enabled.
It skips other branches and compares the backend tree against the previous
deployed commit so a push containing multiple commits is checked together.

```sh
if [ "$VERCEL_GIT_COMMIT_REF" != "main" ]; then exit 0; fi; git diff --quiet "${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}" HEAD -- .
```

An unchanged tree returns 0 and skips the build. A changed tree returns 1
and starts the build. Check the commit SHA in Vercel Deployments and verify
[API health](https://goodbasket-api.vercel.app/api/health) after deployment.

Choose `backend` as the project root and Express as the framework.
Use automatic detection of `app.js`. Leave build and output overrides empty.
Set the following environment variables for the target environment.

| Name | Value |
| --- | --- |
| DB_MODE | supabase |
| SUPABASE_DATABASE_URL | Password-free session pooler URI from backend/.env |
| SUPABASE_DB_PASSWORD | Raw database password without surrounding dotenv quotes |
| FRONTEND_ORIGIN | Exact HTTPS Netlify site origin, without a path |

Use a comma-separated list for additional trusted origins. Do not copy the
Windows certificate path, local database URL or PORT to Vercel.
The hosted pool uses the bundled public certificate and up to three
connections per running instance. Check `/api/health` and `/api/offers/summary`.

## Netlify

Use the repository root with its netlify.toml. The configuration sets the base
to frontend, runs npm run build, publishes dist and handles React Router links.
Set VITE_API_URL to the HTTPS Vercel origin without /api. Never put database
credentials in frontend variables. Rebuild after changing the API origin.
If the Netlify origin changes, update FRONTEND_ORIGIN and redeploy the API.

## Local development

Run npm run dev separately in backend and frontend. Leave VITE_API_URL empty
to use Vite's /api proxy. The default backend target is http://localhost:8000.
Keep the existing backend/.env. Neither hosting service runs the Python collector.
