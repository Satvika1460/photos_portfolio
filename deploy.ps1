<#
Helper PowerShell script to prepare and push the site to GitHub.
This tries to create a GitHub repo via the 'gh' CLI if available, otherwise it only creates a local git repo and commits.
Usage:
  .\deploy.ps1 -RepoName "my-photos" -RemoteUrl "https://github.com/you/my-photos.git"
#>
param(
  [string]$RepoName = "photos-portfolio",
  [string]$RemoteUrl = "",
  [string]$Branch = "main"
)

Write-Host "Preparing local git repository..."
if (-not (Test-Path .git)){
  git init
  git add .
  git commit -m "Initial commit"
} else {
  Write-Host "Git repository already initialized."
}

if ($RemoteUrl -ne ""){
  Write-Host "Adding remote and pushing to remote..."
  git remote add origin $RemoteUrl -ErrorAction SilentlyContinue
  git branch -M $Branch
  git push -u origin $Branch
  Write-Host "Pushed. If this is a new GitHub repo, the GitHub Actions workflow in .github/workflows/pages.yml will run and deploy to Pages (when Pages is enabled)."
} elseif (Get-Command gh -ErrorAction SilentlyContinue) {
  Write-Host "'gh' CLI detected — creating repo on GitHub and pushing..."
  gh repo create $RepoName --public --source . --remote origin --push
  Write-Host "Repo created and pushed. GitHub Actions will deploy to Pages (when enabled)."
} else {
  Write-Host "No remote provided and 'gh' CLI not found."
  Write-Host "To deploy: create a GitHub repo, add it as 'origin', and push the main branch."
  Write-Host "e.g. git remote add origin https://github.com/you/your-repo.git; git push -u origin main"
}
