SAIFULLAH PORTFOLIO — SECURE NETLIFY EDIT DASHBOARD
==================================================

FEATURES
- Edit site opens a sign-in dialog; password is checked server-side, not in browser JavaScript.
- Signed HttpOnly, Secure, SameSite=Strict session cookie, expiring after 8 hours.
- Portfolio content is stored in Netlify Blobs; saved edits appear for all visitors.
- Public visitors can read public portfolio content but cannot save changes.

REQUIRED NETLIFY SETUP
1. Deploy this folder to Netlify from a Git repository (recommended).
2. In Netlify site dashboard open Site configuration / Project configuration > Environment variables.
3. Add ADMIN_PASSWORD with a unique password of at least 16 characters. Do not reuse an email or other account password.
4. Add ADMIN_TOKEN_SECRET. Generate a random value locally using: openssl rand -hex 32
5. Copy that generated value into ADMIN_TOKEN_SECRET. Never put either secret in your source code or Git repository.
6. Set the variables for Production (and other contexts only if needed), then trigger a fresh deploy.
7. Build command: npm install. Publish directory: . Functions directory: netlify/functions (configured in netlify.toml).
8. Open the deployed site, click Edit site, and enter the ADMIN_PASSWORD value.

LOCAL PREVIEW
Secure login and cloud saving require Netlify Functions and Netlify Blobs. To test locally, install Node.js and run:
  npm install
  npx netlify dev

SECURITY / DATA
- Keep both environment variables private. Rotate them and redeploy if exposed.
- Netlify Blobs stores only the public-facing portfolio data; do not add private information.
- Export regular JSON backups from the editor Settings tab.
- Browser local storage remains a fallback copy; the live site loads the published Netlify Blobs copy.
- This is a lightweight single-owner admin gate, not a multi-user identity platform.
