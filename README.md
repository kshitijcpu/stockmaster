<div align="center">
<img width="1200" height="475" alt="StockMaster Pro" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# StockMaster Pro

An offline-first stock and inventory management app for fire safety equipment with AI-powered insights. Built with React, TypeScript, Capacitor, and Vite.

## Features

✨ **Smart Inventory Management**
- Organize fire safety equipment across multiple categories
- Real-time stock level tracking with low-stock alerts
- Quick visual overview with dashboard statistics

🤖 **AI-Powered Insights**
- Get inventory recommendations using Google Gemini
- Analyze stock patterns and generate actionable strategies
- Professional business consultant insights

📱 **Cross-Platform**
- Web app deployable to Vercel/Netlify
- Native Android app via Capacitor
- Fully responsive mobile design

🔐 **Secure & Role-Based**
- Admin and Staff user roles
- Secure session management
- Audit logs for all inventory changes

⚡ **Offline-First PWA**
- Works without internet connection
- Automatic service worker updates
- Installable on iOS and Android

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- (Optional) Android Studio for mobile builds

### Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` and add your Google Gemini API key:
   ```
   VITE_API_KEY=your_google_gemini_api_key_here
   ```
   Get a free API key from: https://aistudio.google.com/app/apikeys

3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open http://localhost:5174 in your browser

4. **Demo Credentials:**
   - Email: `admin@example.com` 
   - Password: (any value)

## Available Scripts

### Development
```bash
npm run dev          # Start dev server with hot reload
npm run preview      # Preview production build locally
```

### Production
```bash
npm run build        # Build for production (outputs to dist/)
```

### Android
```bash
npm run android:init    # Initialize Android project (first-time only)
npm run android:add     # Add Android platform
npm run android:sync    # Sync web assets and plugins
npm run android:open    # Open Android Studio
npm run android:build   # Build and sync for Android
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
The quickest way to deploy. See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for step-by-step guide.

```bash
# One command deployment (if Vercel CLI is installed)
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Then drag & drop the 'dist' folder to Netlify
```

### Build for Android
```bash
npm run android:build
# Follow prompts to open Android Studio and build APK
```

## Project Structure

```
stockmaster-pro/
├── src/
│   ├── pages/          # Login, Register, Dashboard, Inventory, Logs
│   ├── components/     # Layout, StatCard, etc.
│   ├── services/       # Storage (IndexedDB), API integrations
│   ├── App.tsx         # Main routing
│   ├── index.tsx       # Entry point
│   └── types.ts        # TypeScript interfaces
├── android/            # Native Android project (Capacitor)
├── public/             # Static assets
├── dist/               # Production build output
├── vercel.json         # Vercel deployment config
├── vite.config.ts      # Vite build config
├── tsconfig.json       # TypeScript config
└── package.json        # Dependencies & scripts
```

## Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Routing**: React Router v7
- **Build Tool**: Vite 6
- **Database**: IndexedDB (via Dexie)
- **PWA**: Vite PWA Plugin
- **AI**: Google Gemini API
- **Mobile**: Capacitor
- **Mobile UI**: Material Design

## Performance

- **Main bundle**: 234 KB (gzipped: 68.5 KB)
- **AI vendor**: 254 KB (lazy-loaded)
- **CSS**: 27 KB (gzipped: 5.38 KB)
- **TTI**: ~2-3 seconds
- **Offline capability**: Full PWA support

## Environment Variables

Create a `.env.local` file with:

```env
VITE_API_KEY=your_google_gemini_api_key_here
```

See [.env.example](.env.example) for reference.

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Known Issues & Limitations

- **Android Debug**: Requires adb and Android SDK tools installed
- **AI Features**: Requires valid Google Gemini API key
- **Offline Sync**: Changes sync to cloud when back online (future enhancement)

## Contributing

To modify and test locally:
1. Fork the repository
2. Create a feature branch
3. Run `npm run dev` for live reload
4. Test on both web and Android
5. Submit a pull request

## License

Proprietary - All rights reserved

## Support

- 📧 Email: support@stockmasterpro.com
- 📖 Full docs: [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)
- 🐛 Issues: Report via GitHub Issues

---

**Ready to deploy?** Start with [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for a 5-minute setup guide.
