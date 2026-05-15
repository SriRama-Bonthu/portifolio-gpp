# Deployment Guide

## Prerequisites

- GitHub account (free at https://github.com)
- Vercel account (free at https://vercel.com)
- Node.js installed locally

## Step-by-Step Deployment to Vercel

### Step 1: Initialize Git Locally

```bash
cd portfolio
git init
git add .
git commit -m "Initial commit: Portfolio website with React, Vite, and Tailwind CSS"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository:
   - Name: `portfolio`
   - Description: "Personal portfolio website with animations and modern UI"
   - Make it **Public** (required for free deployment)
   - Do NOT initialize with README (we have one)
   - Click "Create repository"

3. Push your local code to GitHub:
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 3: Deploy to Vercel

1. **Option A: Using Vercel Dashboard**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select your `portfolio` repository from GitHub
   - Vercel auto-detects Vite settings (no changes needed)
   - Click "Deploy"
   - Wait for deployment to complete (~2-3 minutes)

2. **Option B: Using Vercel CLI**
   ```bash
   npm install -g vercel
   vercel
   # Follow the prompts
   ```

### Step 4: Custom Domain (Optional)

In Vercel Dashboard:
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Step 5: Auto-Deployment

After initial deployment, every push to `main` branch automatically deploys:

```bash
# Make changes locally
git add .
git commit -m "Update projects section"
git push origin main
# Vercel automatically deploys within 1-2 minutes
```

## Environment Variables (if needed)

1. In Vercel Dashboard → Settings → Environment Variables
2. Add any required variables
3. Re-deploy for changes to take effect

## Post-Deployment Checklist

### Functionality
- [ ] Live URL loads without errors
- [ ] All pages are accessible
- [ ] Navigation links work
- [ ] Project links redirect correctly
- [ ] Contact form is functional
- [ ] Animations are smooth

### Performance
- [ ] Page loads quickly
- [ ] Images display correctly
- [ ] No 404 errors in console
- [ ] Lighthouse score meets targets

### Mobile
- [ ] Site is responsive on mobile
- [ ] Touch interactions work smoothly
- [ ] No horizontal scrollbars

### Security
- [ ] Site uses HTTPS
- [ ] No security warnings

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules .next dist
npm install
npm run build
```

### Environment Issues
- Ensure Node.js version matches (v16+)
- Check `package.json` has correct scripts
- Verify all imports are correct

### Deployment Stuck
- Check Vercel dashboard logs
- Ensure GitHub connection is authorized
- Try redeploying from Vercel dashboard

## Rollback to Previous Deployment

In Vercel Dashboard:
1. Go to Deployments tab
2. Find the previous working deployment
3. Click the three dots menu
4. Select "Promote to Production"

## Performance Monitoring

In Vercel Dashboard:
1. Go to Analytics tab
2. Monitor:
   - Page load times
   - User interactions
   - Core Web Vitals

## Continuous Deployment

Your portfolio now updates automatically when you:
1. Make code changes locally
2. Commit to Git
3. Push to GitHub main branch

Vercel detects changes within seconds and redeploys.

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/learn/basics/deploying-nextjs-app) (applies to React + Vite)
- [Custom Domains on Vercel](https://vercel.com/docs/concepts/projects/domains)
