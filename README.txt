OG Vault — One-Click Deploy
=============================
No coding, no editing. Do this:

1) GitHub → New repo → name it **og-vault**.
2) Upload ALL files from inside this ZIP to the repo root (not the ZIP/folder).
3) Go to:
   https://render.com/deploy?repo=https://github.com/YOURNAME/og-vault
   (replace YOURNAME with your GitHub username)
4) Click **Create Web Service**. Render auto-sets Node + start + health.
5) After it says LIVE, open:
   https://og-vault.onrender.com/health  →  {"ok": true}
   https://og-vault.onrender.com/        →  redirects to the app

Install on phone:
- iPhone (Safari): Share → Add to Home Screen
- Android (Chrome): ⋮ → Add to Home screen
