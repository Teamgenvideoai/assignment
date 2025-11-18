# Git Initialization Commands

Run these commands to initialize a Git repository and prepare for pushing to GitHub:

```bash
# Initialize Git repository
git init

# Add all files to staging
git add .

# Commit the changes
git commit -m "Initial commit: Companies Directory application"

# Add remote repository (replace with your GitHub repository URL)
git remote add origin https://github.com/yourusername/companies-directory.git

# Push to GitHub
git push -u origin main
```

Remember to replace `yourusername` with your actual GitHub username and `companies-directory` with your repository name if different.

## Creating a New Repository on GitHub

1. Go to [github.com](https://github.com/) and sign in
2. Click the "+" icon in the top right corner and select "New repository"
3. Name your repository (e.g., "companies-directory")
4. Add a description (optional)
5. Choose whether to make it public or private
6. Do not initialize with README, .gitignore, or license (since you already have code)
7. Click "Create repository"
8. Follow the instructions above to push your local code to the repository
