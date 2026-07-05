Deployment instructions

Option A — Render (recommended for simplicity)
1. Create a GitHub repository and push this project (ensure `.env` is NOT committed).
2. Sign in to https://render.com and create a new Web Service.
3. Connect your GitHub repo, choose the branch, and set the build command: `npm install` and start command: `npm start`.
4. In Render dashboard, add Environment Variables: `EMAIL_USER`, `EMAIL_PASSWORD`, `RECIPIENT_EMAIL`, `PORT`.
5. Deploy. Monitor logs on Render; test forms.

Option B — Railway / Railway.app
1. Create a GitHub repo and push code.
2. Connect repo in Railway and deploy; add environment variables in project settings.

Option C — Docker (any container platform)
1. Build locally:
   docker build -t olamiji-snacks:latest .
2. Run locally (temporary):
   docker run -e EMAIL_USER=$EMAIL_USER -e EMAIL_PASSWORD=$EMAIL_PASSWORD -e RECIPIENT_EMAIL=$RECIPIENT_EMAIL -p 3000:3000 olamiji-snacks:latest

Security checklist before production
- Rotate the Gmail app password (revoke exposed password immediately).
- Use hosting secret manager for `EMAIL_PASSWORD` (do NOT store in repo).
- Restrict CORS in `server.js` to your production domain.
- Use OAuth2 or a transactional email provider for better security and deliverability.
- Add CSP and tighten headers (Helmet already enabled).
- Consider HTTPS via platform-managed TLS.

Quick git steps (local)
```bash
git init
git add .
git commit -m "Initial commit"
# create remote on GitHub and push
git branch -M main
git remote add origin git@github.com:YOUR_USER/YOUR_REPO.git
git push -u origin main
```
