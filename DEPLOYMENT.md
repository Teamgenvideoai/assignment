# Deployment Instructions

This document provides instructions for deploying the Companies Directory application to Netlify.

## Prerequisites

- A GitHub account
- A Netlify account (you can sign up for free at [netlify.com](https://www.netlify.com/))

## Steps to Deploy

### Option 1: Deploy via Netlify UI (Recommended)

1. **Push your code to GitHub**
   - Create a new repository on GitHub
   - Push your local code to the repository

2. **Sign in to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com/)
   - Sign in with your account or create a new one

3. **Create a new site**
   - Click on "Add new site" > "Import an existing project"
   - Select "GitHub" as your Git provider
   - Authorize Netlify to access your GitHub account
   - Select the repository you created

4. **Configure build settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click on "Show advanced" and add any environment variables if needed

5. **Deploy the site**
   - Click on "Deploy site"
   - Netlify will build and deploy your site
   - Once complete, you'll get a unique URL for your site (e.g., `https://your-site-name.netlify.app`)

6. **Custom domain (Optional)**
   - In your site settings, go to "Domain management"
   - Click on "Add custom domain" and follow the instructions

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize Netlify in your project**
   ```bash
   cd frontend
   netlify init
   ```
   - Follow the prompts to create a new site or link to an existing one

4. **Deploy your site**
   ```bash
   netlify deploy --prod
   ```

## After Deployment

1. **Test your site**
   - Visit your Netlify URL to ensure everything is working correctly
   - Test the filtering, sorting, and pagination features

2. **Share the URL**
   - Include the URL in your submission to Frontlines Media

## Troubleshooting

- **Build fails**: Check the build logs in Netlify for specific errors
- **Routing issues**: Ensure the `netlify.toml` file is correctly configured with redirects
- **API not working**: Verify that your mock API is correctly set up and accessible

## Additional Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#netlify)
