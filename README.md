# SparkleQuest ✨

A beautiful, gamified habit tracker for children with Google Authentication and Firebase real-time database sync.

## Features

✨ **Gamified Experience**
- Daily habit tracking with interactive stars, hearts, and uh-ohs
- Monthly scratch-off reward cards with surprise rewards
- Theme customization per child
- Animated confetti celebrations

🔐 **Secure**
- Google OAuth authentication
- Firestore real-time database
- Production-grade security rules
- No passwords to manage

📱 **Responsive**
- Works on desktop, tablet, and mobile
- Beautiful animations with Framer Motion
- Intuitive child-friendly UI

📊 **Family Features**
- Parent manages multiple children
- Track habits by date
- Monthly calendar view
- Customizable reward tiers

## Tech Stack

- **Frontend**: React 18 + Vite
- **Database**: Firebase Firestore (real-time, NoSQL)
- **Authentication**: Firebase Google OAuth
- **Styling**: CSS with animations
- **Animations**: Framer Motion
- **Calendar**: React Calendar
- **Deployment**: Vercel

## 🚀 Ready to Deploy? 

**Status:** ✅ Production-ready with Google Auth + Firebase  
**Time to Launch:** 60 minutes  

**Quick Path to Production:**
1. Read [`DEPLOY_NOW.md`](./DEPLOY_NOW.md) (5 min overview)
2. Create Firebase project + get credentials (10 min)
3. Push to GitHub + connect Vercel (10 min)
4. Add environment variables (10 min)
5. Deploy! (Vercel auto-builds in 2-3 min)

**See:** [`FINAL_SUMMARY.txt`](./FINAL_SUMMARY.txt) for quick reference

## 📚 Documentation Index

**Choose your path:**

| Goal | Document | Time |
|------|----------|------|
| **🎯 Deploy ASAP** | [`DEPLOY_NOW.md`](./DEPLOY_NOW.md) | 5 min read + 60 min setup |
| **📋 Full Checklist** | [`PRE_DEPLOYMENT_CHECKLIST.md`](./PRE_DEPLOYMENT_CHECKLIST.md) | 15 min read |
| **📖 Step-by-Step** | [`VERCEL_DEPLOYMENT_STEPS.md`](./VERCEL_DEPLOYMENT_STEPS.md) | 20 min read |
| **🔧 Firebase Setup** | [`PRODUCTION_SETUP.md`](./PRODUCTION_SETUP.md) | 30 min read |
| **⚡ Quick Ref** | [`QUICK_REFERENCE.md`](./QUICK_REFERENCE.md) | 2 min |
| **📊 What Changed** | [`IMPLEMENTATION_SUMMARY.md`](./IMPLEMENTATION_SUMMARY.md) | 10 min |

**⚡ TL;DR?** Run these commands:
```bash
npm run verify                    # Verify setup
npm run dev                       # Test locally
npm run build                     # Build production
```

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/manjunaths222/sparklequest.git
cd sparklequest
npm install
```

### 2. Set Up Firebase

Follow the [Production Setup Guide](./PRODUCTION_SETUP.md) to:
- Create a Firebase project
- Get your credentials
- Create `.env` file

### 3. Run Locally

```bash
npm run dev
```

Visit `http://localhost:5173`

### 4. Deploy to Vercel

```bash
git add .
git commit -m "Production ready"
git push origin main
```

Then connect to Vercel at [vercel.com](https://vercel.com)

## Project Structure

```
sparklequest/
├── src/
│   ├── components/           # Reusable UI components
│   ├── contexts/             # Auth and Data contexts
│   ├── pages/                # App pages (Dashboard, Tracker, etc)
│   ├── styles/               # Global and component styles
│   ├── utils/                # Helper functions
│   ├── firebase.js           # Firebase initialization
│   └── App.jsx               # Root component
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── PRODUCTION_SETUP.md       # Detailed setup guide
├── DEPLOYMENT_CHECKLIST.md   # Pre-launch checklist
├── firestore.rules           # Firestore security rules
└── vite.config.js            # Vite configuration
```

## Firebase Setup

### Collections Schema

```
users/{uid}
  - displayName, email, photoURL
  - createdAt, updatedAt
  └── children/{childId}
      - name, age, theme
      ├── entries/{dateStr}
      │   - date, stars, hearts, uhOhs, notes
      └── scratches/{yearMonth}
          - revealedAt, rewards

users/{uid}/meta/config
  - defaultTheme, dailyTarget, rewardTiers
```

### Security Rules

User can only access:
- Their own user document
- Children they created
- Tracking data for their children
- Reward cards for their children

See `firestore.rules` for complete rules.

## Environment Variables

Create `.env` with your Firebase credentials:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Get these from Firebase Console → Project Settings → Your apps

## Development

```bash
# Install dependencies
npm install

# Start dev server (hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Production Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel Settings
4. Deploy

### Manual Deployment

```bash
npm run build
# Deploy dist/ folder to your hosting
```

## Troubleshooting

### "Google Sign-In Not Working"
- Check browser console for errors
- Verify domain is in Firebase Authorized Domains
- Try incognito mode
- Check Firebase Console → Authentication → Settings

### "Can't Create Children"
- Ensure Firestore is in production mode
- Check Firestore Rules are published
- Check browser console for permission errors
- Verify user document exists in Firestore

### "Build Failed"
- Check all `VITE_FIREBASE_*` env vars are set
- Run `npm install` to update dependencies
- Delete `node_modules` and reinstall if needed

## Performance

- Code splitting: Firebase library in separate chunk
- Minification: Terser for production
- Sourcemaps: Disabled in production for security
- Lazy loading: Route components lazy-loaded
- Caching: Firestore real-time listeners for sync

## Security

✅ **Secure by Design**
- API keys are public (Firebase design pattern)
- Security enforced by Firestore Rules
- User authentication via OAuth
- HTTPS enforced by Vercel
- No passwords stored or transmitted

⚠️ **Never**
- Commit `.env` to Git (already in `.gitignore`)
- Share Firebase credentials
- Disable Firestore security rules
- Use client-side only authentication

## Support

For issues:
1. Check [Troubleshooting](#troubleshooting) section
2. Read [PRODUCTION_SETUP.md](./PRODUCTION_SETUP.md)
3. Check browser console (F12)
4. Check Vercel deployment logs
5. Check Firebase Console for errors

## Contributing

1. Fork the repo
2. Create feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m "Add my feature"`
4. Push to branch: `git push origin feature/my-feature`
5. Open Pull Request

## License

MIT License - feel free to use for personal or commercial projects

## Changelog

### v1.0.0 (Production Release)
- ✨ Initial production release
- 🔐 Firebase authentication configured
- 📊 Firestore database integrated
- 🎯 Security rules deployed
- 🚀 Vercel deployment ready

---

Made with ❤️ for happy, tracked habits ✨
