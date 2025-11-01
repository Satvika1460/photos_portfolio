Deploying the photography portfolio to GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/pages.yml` which will publish the repository root to GitHub Pages whenever you push to the `main` branch.

Quick steps (recommended)

1. Create a GitHub repository (or use the GitHub CLI):

   gh repo create your-username/photos-portfolio --public --source . --remote origin --push

   The command above will create a repo, add the remote, and push the current folder. After the push, GitHub Actions will run the workflow and publish the site.

Manual steps

1. Open PowerShell and push the project to a new GitHub repo:

   Set-Location -Path .\photos-portfolio
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/photos-portfolio.git
   git branch -M main
   git push -u origin main

2. After the push, check Actions -> Workflows in GitHub to ensure the `Deploy to GitHub Pages` workflow runs successfully.

Notes

- The workflow will upload the repository root and the `actions/deploy-pages` action will publish it to Pages. You may need to enable Pages in the repository settings (in many cases the Action will configure it automatically).
- If you prefer Netlify or Vercel, those services can deploy static folders directly; you can drag-and-drop or connect the GitHub repo for automatic deploys.

Helper script

- There's a `deploy.ps1` helper that will attempt to use the `gh` CLI to create and push a repo or push to a provided remote URL. It does not auto-enable Pages; Pages is configured by the deploy action when the Action runs in GitHub.
