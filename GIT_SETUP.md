# Git Repository Setup Instructions

## Step 1: Configure Git (if not already done)

Run these commands with your actual name and email:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Or for this repository only (without --global):

```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

## Step 2: Create Initial Commit

```bash
git commit -m "Initial commit: Full-stack Smart Task Manager with Next.js, NestJS, JWT auth, and PostgreSQL"
```

## Step 3: Create a GitHub Repository

1. Go to https://github.com and sign in
2. Click the "+" icon in the top right → "New repository"
3. Name it: `Smart-Task_Manager` (or any name you prefer)
4. **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

## Step 4: Connect to Remote and Push

After creating the repository on GitHub, run:

```bash
# Add remote (replace USERNAME and REPO_NAME with your actual values)
git remote add origin https://github.com/USERNAME/REPO_NAME.git

# Push to main branch
git branch -M main
git push -u origin main
```

## Step 5: Verify

Check your repository on GitHub - all files should be there!

---

**Note:** Sensitive files (`.env`, `env.txt`) are already excluded via `.gitignore` for security.

