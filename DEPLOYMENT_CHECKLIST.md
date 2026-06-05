# Deployment Checklist for StockMaster Pro

Use this checklist to ensure your app is ready for deployment to Vercel.

## Pre-Deployment

- [ ] **Install dependencies**: `npm install`
- [ ] **Run build test**: `npm run build` (should complete without errors)
- [ ] **Test locally**: `npm run dev` and verify all pages load
- [ ] **Test demo login**: Use `admin@example.com` to access the app
- [ ] **Test AI features**: Click "AI Insights" on Dashboard (requires API key)
- [ ] **Check console errors**: Open DevTools (F12) → Console tab, verify no critical errors

## Environment Setup

- [ ] **GitHub account**: Repository pushed to GitHub
- [ ] **Vercel account**: Signed up at https://vercel.com (free tier available)
- [ ] **Google Gemini API key**: Get free key from https://aistudio.google.com/app/apikeys
- [ ] **.env.local set**: Copy `.env.example` to `.env.local` and fill in `VITE_API_KEY`

## Vercel Deployment

- [ ] **Connect GitHub repo** to Vercel
- [ ] **Set environment variable** in Vercel:
  - Name: `VITE_API_KEY`
  - Value: `your-google-gemini-api-key`
- [ ] **Run build** on Vercel (wait for completion)
- [ ] **Visit deployment URL** and verify app loads

## Post-Deployment

- [ ] **Test login**: Demo credentials work on live site
- [ ] **Test inventory**: Create/update/delete items
- [ ] **Test AI insights**: Generate inventory recommendations
- [ ] **Test offline**: Disconnect internet, verify cached features work
- [ ] **Check mobile**: Test on phone/tablet (responsive design)
- [ ] **Verify PWA**: Open DevTools → Application → Service Workers (should be active)

## Performance Checks

- [ ] **Lighthouse score**: Run in DevTools → Lighthouse, target 80+ scores
- [ ] **Bundle size**: Build output should be ~560 KB (dev-dist/sw.js)
- [ ] **Load time**: Main page should load in < 3 seconds on 4G

## Common Issues

| Issue | Solution |
|-------|----------|
| Build fails with "API_KEY undefined" | Set `VITE_API_KEY` in Vercel environment variables |
| White page after deploy | Check for 404 errors in browser console |
| AI features don't work | Verify API key is correct and not expired |
| Offline doesn't work | Wait 1-2 minutes for service worker to install |

## Deployment Status

- **Current Status**: ✅ Ready for Deployment
- **Build**: ✅ Passes (npm run build)
- **Type Check**: ✅ TypeScript compilation
- **Bundle**: ✅ Optimized with code splitting
- **PWA**: ✅ Configured and ready

## Next Steps

1. Push code to GitHub (if not already done)
2. Follow [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for step-by-step guide
3. Set up environment variables in Vercel project
4. Deploy and share your URL!

---

**Deployed?** Share your URL and send feedback: support@stockmasterpro.com
