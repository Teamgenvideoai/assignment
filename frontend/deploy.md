# Netlify Deployment Steps

Follow these steps to deploy your Companies Directory application to Netlify:

## Option 1: Deploy via Netlify UI (Recommended for Beginners)

1. **Create a Netlify account**
   - Go to [netlify.com](https://www.netlify.com/) and sign up if you don't have an account

2. **Prepare your project**
   - Make sure your project is pushed to GitHub
   - Ensure your `netlify.toml` file is properly configured

3. **Deploy from the Netlify UI**
   - Log in to Netlify
   - Click "New site from Git"
   - Choose GitHub as your Git provider
   - Authorize Netlify to access your GitHub repositories
   - Select your repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

4. **Wait for deployment**
   - Netlify will build and deploy your site
   - You'll get a unique URL like `random-name.netlify.app`

5. **Custom domain (Optional)**
   - You can set up a custom domain in the Netlify settings

## Option 2: Deploy via Netlify CLI (For Advanced Users)

If you have Netlify CLI installed, you can deploy directly from your terminal:

```bash
# Install Netlify CLI if you haven't already
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize Netlify in your project
netlify init

# Deploy to production
netlify deploy --prod
```

## Troubleshooting

If you encounter any issues during deployment:

1. **Build failures**
   - Check the build logs in Netlify for specific errors
   - Make sure all dependencies are properly installed
   - Verify that your build command is correct

2. **Routing issues**
   - Ensure your `netlify.toml` file includes proper redirects for SPA routing

3. **Environment variables**
   - If your app uses environment variables, make sure to set them in Netlify's environment settings

## After Deployment

1. **Test your site**
   - Visit your Netlify URL to ensure everything is working correctly
   - Test all features: filtering, sorting, pagination

2. **Share the URL**
   - Include the Netlify URL in your submission
