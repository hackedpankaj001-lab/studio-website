# Vercel Deployment Guide

This guide will help you deploy your creative studio website to Vercel.

## Prerequisites

- Vercel account (free)
- GitHub, GitLab, or Bitbucket account
- This repository pushed to your Git provider

## Quick Deploy Option

### 1. Connect Your Git Repository

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Vercel will automatically detect it's a Next.js project

### 2. Configure Environment Variables

In the Vercel dashboard, add these environment variables:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### 3. Deploy

Click "Deploy" and Vercel will:
- Install dependencies
- Build the project
- Deploy to their global CDN

## Manual Deploy Option

### 1. Install Vercel CLI

```bash
npm i -g vercel
```

### 2. Login to Vercel

```bash
vercel login
```

### 3. Deploy

```bash
cd /path/to/studio-website
vercel --prod
```

## Configuration Files

- `vercel.json` - Vercel configuration
- `.env.example` - Environment variables template
- `next.config.js` - Next.js production optimizations

## Build Optimization

The project includes:

- **Bundle Size Optimization**: Package imports optimized
- **Performance**: Compression enabled, static generation where possible
- **SEO**: Meta tags, Open Graph, sitemap ready
- **Images**: Optimized for web performance

## Environment Variables

Create a `.env.local` file for local development:

```bash
cp .env.example .env.local
```

Update the values as needed.

## Custom Domain

After deployment, you can:

1. Go to your project settings in Vercel
2. Add a custom domain
3. Update `NEXT_PUBLIC_SITE_URL` in your environment variables

## Performance Monitoring

Vercel provides:
- Real-time analytics
- Performance metrics
- Error tracking
- Web Vitals

## Troubleshooting

### Build Errors
- Check all dependencies are installed
- Verify environment variables
- Check the build logs

### Runtime Errors
- Check environment variables are correctly set
- Verify API endpoints (if any)
- Check the browser console

### Performance Issues
- Use the bundle analyzer: `npm run analyze`
- Check Vercel Analytics
- Optimize images and assets

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Check mobile responsiveness
- [ ] Verify theme toggle works
- [ ] Test navigation and links
- [ ] Check SEO meta tags
- [ ] Verify Open Graph images
- [ ] Test contact form (if implemented)
- [ ] Check page load speed
- [ ] Set up custom domain (if needed)

## Continuous Deployment

Vercel automatically:
- Deploys on every push to main branch
- Creates preview URLs for pull requests
- Rolls back on deployment failures

## Analytics

Enable Vercel Analytics in your project settings to monitor:
- Page views
- Performance metrics
- User behavior
- Error rates

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Vercel Community](https://vercel.com/community)
