# Vercel Deployment Guide for StockMaster Pro

This guide will help you deploy StockMaster Pro to Vercel in just a few steps.

## Prerequisites

- GitHub account with the repository pushed
- Vercel account (free at https://vercel.com)
- Google Gemini API key for AI features (optional but recommended)

## Step 1: Prepare Your Repository

1. Initialize Git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Push to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/stockmaster-pro.git
git branch -M main
git push -u origin main
```

## Step 2: Set Up Environment Variables

### Google Gemini API Key Setup
1. Get your free API key from: https://aistudio.google.com/app/apikeys
2. Keep it safe — you'll need it in the next step

## Step 3: Deploy to Vercel

### Option A: Using Vercel Dashboard (Easiest)

1. Go to https://vercel.com and sign in
2. Click "Add New..." → "Project"
3. Select your GitHub repository (`stockmaster-pro`)
4. **Important**: In "Environment Variables" section, add:
   - **Name**: `VITE_API_KEY`
   - **Value**: `your-google-gemini-api-key`
   - Click "Add"
5. Click "Deploy"
6. Wait 2-3 minutes for deployment to complete
7. Your app is now live! Copy the deployment URL

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# From your project root, deploy:
vercel

# Follow the prompts:
# - Link to existing project or create new
# - Confirm project name
# - Confirm build settings (should auto-detect)
# - When asked about env vars, add: VITE_API_KEY=your_key_here

# Set environment variable for production:
vercel env add VITE_API_KEY
# Enter your Google Gemini API key when prompted

# Re-deploy to apply env var:
vercel --prod
```

## Step 4: Verify Deployment

1. Visit your deployment URL
2. Login with demo credentials:
   - **Email**: `admin@example.com`
   - **Password**: Any value (demo auth)
3. Navigate to Dashboard
4. Click "AI Insights" button to test the Google Gemini integration

## Post-Deployment

### Features Included
- ✅ Offline-first PWA (works without internet)
- ✅ Stock and inventory management for fire safety equipment
- ✅ AI-powered inventory insights via Google Gemini
- ✅ Role-based access (Admin/Staff)
- ✅ History and audit logs
- ✅ Mobile-responsive design

### Performance Metrics
- **Build output**: ~560 KB (PWA precache)
- **Main JS bundle**: 234 KB (gzipped: 68.5 KB)
- **AI vendor bundle**: 254 KB (lazy-loaded)
- **CSS**: 27.28 KB (gzipped: 5.38 KB)
- **Time to Interactive**: ~2-3 seconds

### Useful URLs
- **Deployment dashboard**: https://vercel.com/dashboard
- **Logs & monitoring**: Select project → "Deployments" tab
- **Custom domain**: Project Settings → Domains

## Troubleshooting

### Build fails with "API_KEY is undefined"
- Make sure `VITE_API_KEY` environment variable is set in Vercel project settings
- Redeploy after setting the variable

### Offline features not working
- The PWA service worker is automatically installed
- Open DevTools (F12) → Application tab → Service Workers
- Verify "sw.js" is registered and active

### "No devices found" error on Android
- This is expected — only happens when trying to test locally with Android
- For production web deployment, this error doesn't apply

## Build Optimization

The project is configured with:
- **Chunk splitting**: Separates vendor, app, and AI libraries for better caching
- **Lazy loading**: Google Gemini library loads only when needed
- **PWA support**: Full offline capability with service worker
- **Compression**: CSS and JS are minified and gzip-compressed

## Environment Variables Reference

| Variable | Required | Purpose |
|----------|----------|---------|
| `VITE_API_KEY` | Yes* | Google Gemini API key for AI insights |

*Optional for basic inventory management; required for "AI Insights" feature

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [React + Vite Guide](https://vitejs.dev/guide/#scaffolding-your-first-vite-project)
- [Google Gemini API](https://ai.google.dev/)
- [PWA Overview](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

---

**Questions?** Check the main [README.md](./README.md) or reach out to the development team.
