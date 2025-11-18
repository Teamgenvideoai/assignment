# GitHub Repository Setup Guide

This guide will help you set up a GitHub repository for your Companies Directory project and push your code to it.

## Prerequisites

- A GitHub account
- Git installed on your computer

## Steps to Set Up GitHub Repository

1. **Create a new repository on GitHub**
   - Go to [github.com](https://github.com/) and sign in
   - Click on the "+" icon in the top right corner and select "New repository"
   - Name your repository (e.g., "companies-directory")
   - Add a description (optional)
   - Choose whether to make it public or private
   - Do not initialize with README, .gitignore, or license (since you already have code)
   - Click "Create repository"

2. **Initialize Git in your local project (if not already done)**
   ```bash
   cd c:\Praveen\Frontend-assignment
   git init
   ```

3. **Add your files to Git**
   ```bash
   git add .
   ```

4. **Commit your files**
   ```bash
   git commit -m "Initial commit: Companies Directory project"
   ```

5. **Add the remote repository**
   ```bash
   git remote add origin https://github.com/your-username/companies-directory.git
   ```
   Replace `your-username` with your GitHub username and `companies-directory` with your repository name.

6. **Push your code to GitHub**
   ```bash
   git push -u origin main
   ```
   Note: If your default branch is named `master` instead of `main`, use `git push -u origin master`.

## Recording a Video Walkthrough

As required in the assignment, you need to record a 2-3 minute video that includes:

1. **Code walkthrough**
   - Explain the project structure
   - Highlight key components and their functionality
   - Explain your state management approach

2. **Demo of working screens**
   - Show the application running
   - Demonstrate filtering companies by name, industry, and location
   - Show sorting functionality
   - Demonstrate pagination

3. **Explanation of approach**
   - Briefly explain your design decisions
   - Mention any challenges and how you solved them
   - Highlight any bonus features you implemented

## Tools for Recording

You can use various tools to record your screen:

- **Windows**: Xbox Game Bar (Win+G), OBS Studio
- **macOS**: QuickTime Player, OBS Studio
- **Online**: Loom, Screencastify

## Submitting Your Assignment

1. Share your GitHub repository link
2. Share your deployment link (from Netlify/Vercel)
3. Share your video recording (you can upload it to YouTube as unlisted, or use a file-sharing service)

Good luck with your submission!
