# 🚀 Deployment Guide

## Production Build

### Build the Project
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Deployment Options

### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

**Configuration:**
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### 2. Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

**Configuration:**
- Build Command: `npm run build`
- Publish Directory: `dist`

### 3. GitHub Pages

Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/royal-kiana-suites"
}
```

Install gh-pages:
```bash
npm install --save-dev gh-pages
```

Add deploy scripts to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

Deploy:
```bash
npm run deploy
```

### 4. Traditional Hosting (cPanel, etc.)

1. Run `npm run build`
2. Upload contents of `dist/` folder to your web server
3. Configure server to serve `index.html` for all routes

## Environment Variables

For production, set these environment variables:

```bash
VITE_API_URL=your_production_api_url
VITE_GA_TRACKING_ID=your_google_analytics_id
```

## Performance Optimization

The build is already optimized with:
- ✅ Code splitting
- ✅ Minification
- ✅ Tree shaking
- ✅ Asset optimization
- ✅ Gzip compression ready

## Post-Deployment Checklist

- [ ] Test all pages and navigation
- [ ] Verify responsive design on mobile
- [ ] Check all images load correctly
- [ ] Test form submissions
- [ ] Verify smooth scrolling works
- [ ] Test all hover animations
- [ ] Check browser console for errors
- [ ] Test on multiple browsers
- [ ] Verify SEO meta tags
- [ ] Test page load speed

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS or use Netlify DNS

## SSL Certificate

Both Vercel and Netlify provide free SSL certificates automatically.

## Monitoring

Consider adding:
- Google Analytics for traffic monitoring
- Sentry for error tracking
- Lighthouse CI for performance monitoring

## Support

For deployment issues:
- Check build logs
- Verify all dependencies are installed
- Ensure Node.js version compatibility (v18+)

---

**Ready to go live! 🎉**
