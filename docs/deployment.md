# Deployment Guide - Evelyn & Stone

Official Domain: `evelyn-stone.com`

## Domain & DNS (Researcher Verified)
The domain `evelyn-stone.com` is registered and currently uses Squarespace DNS. 
Google Workspace is already active for email (`smtp.google.com`).

### DNS Migration to Vercel (Recommended)
1. Point Nameservers to Vercel:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`
2. Ensure the following records are maintained/added in Vercel DNS:
   - **A (@)**: `76.76.21.21`
   - **CNAME (www)**: `evelyn-stone-com.vercel.app.`
   - **MX (@)**: `1 smtp.google.com` (Maintain for Google Workspace)
   - **TXT (@)**: `v=spf1 include:_spf.google.com ~all` (Maintain for Google Workspace)

## Frontend Deployment (Vercel)
1.  Connect the `frontend/` directory to a new Vercel project.
2.  Set the Framework Preset to `Vite`.
3.  Add Environment Variable:
    - `VITE_API_URL`: `https://evelyn-stone.com/api` (If using integrated backend) or `https://api.evelyn-stone.com`
4.  Configure the domains `evelyn-stone.com` and `www.evelyn-stone.com` in Vercel settings.

## Backend Deployment (Vercel)
1.  Connect the `backend/` directory to Vercel (or deploy as a monorepo).
2.  Add Environment Variables:
    - `CLIENT_URL`: `https://evelyn-stone.com`
    - `TURSO_DATABASE_URL`: (Your Turso DB URL)
    - `TURSO_AUTH_TOKEN`: (Your Turso Auth Token)
3.  Verify the `vercel.json` in `backend/` correctly routes `/api` to `api/index.js`.

## Database (Turso)
- Ensure the schema is synchronized.
- The `team-db` CLI uses Turso internally. For production, ensure the `backend` has the correct `TURSO_` environment variables if it uses a direct driver, or continue using the `team-db` wrapper if the environment supports it (though a direct driver is recommended for production performance).

## SSL/HTTPS
- Vercel and most modern hosts provide automatic SSL (Let's Encrypt).
- Ensure all `fetch` calls in the frontend use `https`.
