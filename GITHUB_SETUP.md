# Push to GitHub – Step by Step

## Step 1: Install Git (one time)

Download and install: https://git-scm.com/download/win  
Use default options. **Restart Cursor** after installing.

## Step 2: Create empty repo on GitHub

1. Go to https://github.com/new
2. Repository name: `backend-intern-assignment` (or any name)
3. **Public**
4. **Do NOT** check "Add a README"
5. Click **Create repository**
6. Copy your repo URL, e.g. `https://github.com/YOUR_USERNAME/backend-intern-assignment.git`

## Step 3: Run these commands

Open PowerShell in this folder and replace `YOUR_USERNAME` and repo name:

```powershell
cd C:\Users\User\backend-intern-assignment

git init
git add .
git status
```

Confirm **`backend/.env` is NOT** in the list. If it appears, stop and ask for help.

```powershell
git commit -m "Backend intern assignment: JWT auth, tasks CRUD, React UI"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/backend-intern-assignment.git
git push -u origin main
```

When prompted, sign in to GitHub in the browser (or use a Personal Access Token as password).

## Step 4: Submit assignment

Email or form should include:

- **Repo link:** `https://github.com/YOUR_USERNAME/backend-intern-assignment`
- Note: README has setup instructions; Swagger at `/api/docs`; Postman in `postman/`

---

## Alternative: GitHub Desktop

1. Install https://desktop.github.com/
2. File → Add local repository → this folder
3. Commit → Publish repository
