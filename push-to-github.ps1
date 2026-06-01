# Run after Git is installed and you created an empty GitHub repo.
# Usage: .\push-to-github.ps1 -GitHubUrl "https://github.com/YOUR_USERNAME/backend-intern-assignment.git"

param(
    [Parameter(Mandatory = $true)]
    [string]$GitHubUrl
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git is not installed. Install from https://git-scm.com/download/win and restart PowerShell." -ForegroundColor Red
    exit 1
}

if (Test-Path ".git") {
    Write-Host "Git repo already initialized."
} else {
    git init
}

$status = git status --porcelain
if ($status -match "\.env") {
    Write-Host "WARNING: .env may be staged. Check .gitignore before committing." -ForegroundColor Yellow
}

git add .
git status

$hasCommits = git rev-parse HEAD 2>$null
if (-not $hasCommits) {
    git commit -m "Backend intern assignment: JWT auth, tasks CRUD, React UI"
} else {
    $unstaged = git status --porcelain
    if ($unstaged) {
        git commit -m "Update assignment project"
    }
}

git branch -M main

$remotes = git remote 2>$null
if ($remotes -contains "origin") {
    git remote set-url origin $GitHubUrl
} else {
    git remote add origin $GitHubUrl
}

Write-Host "`nPushing to $GitHubUrl ..." -ForegroundColor Cyan
Write-Host "Sign in when GitHub prompts you in the browser.`n"
git push -u origin main

Write-Host "`nDone! Your repo URL: $($GitHubUrl -replace '\.git$','')" -ForegroundColor Green
