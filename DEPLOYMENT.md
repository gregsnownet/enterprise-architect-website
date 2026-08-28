# AWS Amplify Deployment Guide

This guide will help you deploy your Enterprise Architect Website to AWS Amplify.

## Prerequisites

- AWS Account
- GitHub repository with your code
- AWS CLI installed (optional, for advanced configuration)

## Deployment Steps

### 1. Push Code to GitHub

First, ensure all your changes are committed and pushed to your GitHub repository:

```bash
git add .
git commit -m "Prepare for AWS Amplify deployment"
git push origin main
```

### 2. Set Up AWS Amplify

1. **Sign in to AWS Console**
   - Go to https://console.aws.amazon.com/amplify/
   - Sign in with your AWS credentials

2. **Create New App**
   - Click "New app" > "Host web app"
   - Select "GitHub" as your repository service
   - Click "Continue"

3. **Authorize GitHub**
   - Authorize AWS Amplify to access your GitHub account
   - Select the repository: `enterprise-architect-website`
   - Select the branch: `main` (or your default branch)
   - Click "Next"

4. **Configure Build Settings**
   - App name: `enterprise-architect-website`
   - The build settings should auto-detect from `amplify.yml`
   - Verify the build configuration matches `amplify.yml` at the repo root —
     `npm ci` / `npm run build`, artifacts from `build/`, `node_modules` cached,
     plus the `customHeaders` block (HSTS, `X-Content-Type-Options`,
     `X-Frame-Options`, `Referrer-Policy`, and a one-year immutable cache on
     `/static/**`)
   - Click "Next"

5. **Review and Deploy**
   - Review all settings
   - Click "Save and deploy"

### 3. Wait for Deployment

AWS Amplify will now:
- Provision resources
- Clone your repository
- Install dependencies
- Build your application
- Deploy to a CDN

This process typically takes 3-5 minutes.

### 4. Access Your Website

Once deployment is complete:
- You'll receive a URL like: `https://main.xxxxxx.amplifyapp.com`
- Your website will be live and accessible globally via CloudFront CDN

### 5. Set Up Custom Domain (Optional)

To use a custom domain:

1. In the Amplify console, select your app
2. Go to "Domain management"
3. Click "Add domain"
4. Enter your domain name
5. Follow the DNS configuration instructions
6. Wait for SSL certificate provisioning (can take up to 24 hours)

## Configuration Files

### amplify.yml
Build configuration for AWS Amplify. Specifies:
- Node.js build commands
- Output directory (build)
- Caching strategy

### .env.production
Production environment variables:
- `GENERATE_SOURCEMAP=false` - Disables source maps for security
- `REACT_APP_ENV=production` - Sets environment to production

### Routing
The site uses **hash routes** (`/#/projects`, `/#/experience`, …), so every
section is shareable and deep-linkable with no server-side rewrite. Amplify
needs no configuration for this.

`public/_redirects` and `public/rewrites.json` are leftovers from an earlier
Netlify-style setup; Amplify Hosting does not read redirect rules from the build
output, so they do nothing either way. If you ever switch to path routing
(`/projects`), add the rule by hand in **Amplify Console → Rewrites and
redirects**: source `/<*>`, target `/index.html`, type **404-200**.

## Automatic Deployments

AWS Amplify is configured for continuous deployment:
- Every push to the `main` branch triggers a new build
- Changes are automatically deployed after successful build
- Build status is visible in the Amplify console

## Monitoring and Logs

Access deployment logs:
1. Go to AWS Amplify Console
2. Select your app
3. Click on the latest build
4. View detailed logs for each build phase

## Build Settings

The application uses:
- **React 18.2.0** - Modern React framework
- **Create React App 5.0.1** - Build tooling
- **Node.js** - AWS Amplify uses latest LTS version by default

There is no component library. The design is hairlines, type, and outlined
controls, styled with plain CSS and custom properties — Material-UI was removed
in the editorial refresh and should not come back.

## Environment Variables (if needed)

To add environment variables:
1. Go to Amplify Console > App settings > Environment variables
2. Add any required variables
3. Redeploy the application

## Cost Considerations

AWS Amplify Hosting pricing (as of 2025):
- **Build & Deploy**: $0.01 per build minute
- **Hosting**: $0.15 per GB served
- **Free Tier**:
  - 1,000 build minutes per month
  - 15 GB served per month
  - Valid for 12 months

Your static website will likely stay within free tier limits.

## Troubleshooting

### Build Fails
1. Check build logs in Amplify Console
2. Verify `amplify.yml` configuration
3. Ensure all dependencies are in `package.json`
4. Check for environment-specific issues

### Routes Not Working
Hash routes need no server configuration. If `/#/projects` lands on About,
check that the hash matches a key in `SECTIONS` in `src/App.js`.

### Slow Performance
- Enable CloudFront caching (enabled by default)
- Optimize images and assets
- Consider implementing code splitting

## Updating the Website

To update your website:
1. Make changes locally
2. Test with `npm start`
3. Commit changes: `git commit -m "Update content"`
4. Push to GitHub: `git push origin main`
5. AWS Amplify automatically rebuilds and deploys

## Security

Your website includes:
- HTTPS enabled by default
- CloudFront CDN for DDoS protection
- Source maps disabled in production
- Regular security updates via dependency management

## Support

For issues with:
- **AWS Amplify**: https://docs.aws.amazon.com/amplify/
- **React**: https://react.dev/

## Pre-publish checklist

Run through this before merging to `main`. The first two are the regressions
that have already bitten once.

- [ ] `npm run build` is clean (`CI=true npm run build` to catch warnings).
- [ ] **39 experience bullets across 6 roles, all expanded on first paint**
      (10 / 5 / 5 / 7 / 6 / 6).
- [ ] Cormorant Garamond and Lora both load — nothing falls back to a system serif.
- [ ] Five screenshot plates present; AI Recipe Book has none; every image has
      alt text. *(Blocked until the screenshots are supplied — see
      `src/assets/README.md`.)*
- [ ] `Gregory_Snow_Resume.pdf` exists in `public/`, exported from the current
      resume. **This is the one broken-link risk in the build.**
- [ ] Moderate Populist resolves to `https://www.moderatepopulist.org` (the `www`
      host, not the apex) and opens in a new tab.
- [ ] 320 / 768 / 1440 widths — no horizontal scroll, plates shrink rather than
      overflow.
- [ ] Keyboard tab order: skip link → nav → hero buttons → expand/collapse →
      accordion triggers → form, with the gold focus ring visible throughout.
- [ ] The contact form's `mailto:` opens with an encoded subject and body.

## Post-deploy

1. Hard-refresh past CDN cache (or invalidate in the Console).
2. Confirm gregsnow.net and `www` both resolve and SSL is valid.
3. Re-check the Résumé link and the `mailto:` on a real device.

Rollback is Amplify Console → the previous successful build → **Redeploy this
version**.
