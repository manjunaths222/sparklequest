# SparkleQuest - Quick Reference Card

## 🚀 5-Minute Deployment Checklist

```bash
# 1. Local setup
cp .env.example .env
# Edit .env with your Firebase credentials

# 2. Verify everything works
npm run verify

# 3. Test locally
npm run dev
# Visit http://localhost:5173
# Test Google login

# 4. Push to GitHub
git add .
git commit -m "feat: production-ready setup with Firebase and Google Auth"
git push origin main

# 5. Deploy to Vercel
# Visit vercel.com → Import Project from GitHub
# Add environment variables from your .env file
# Click Deploy
```

## 📋 Environment Variables (from Firebase Console)

Copy these from Firebase Console → Project Settings → General:

```
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=sparklequest-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=sparklequest-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=sparklequest-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

## 🔐 Security Rules Deployment

```bash
# Install Firebase CLI if needed
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase (use existing project)
firebase init

# Deploy Firestore rules (already created at firestore.rules)
firebase deploy --only firestore:rules
```

## 🧪 Testing Checklist

- [ ] Google login works on localhost:5173
- [ ] User document appears in Firestore
- [ ] Can create/edit children data
- [ ] Can add tracking entries
- [ ] Can manage rewards
- [ ] Logout clears everything
- [ ] Page refresh maintains login
- [ ] Mobile responsive
- [ ] Production URL works
- [ ] Google login works on production

## 📱 Authorized Domains (Firebase Console)

Add these to Authentication → Google provider:

```
localhost:5173
sparklequest.vercel.app
your-custom-domain.com
```

## 🗂️ Database Structure

Users who log in automatically get:

```
users/{uid}
├── displayName: string
├── email: string
├── photoURL: string
├── createdAt: timestamp
└── updatedAt: timestamp

children/{childId}
├── parentId: uid
├── name: string
├── age: number
└── ...

tracking/{trackingId}
├── parentId: uid
├── childId: childId
├── type: string
└── ...

rewards/{rewardId}
├── parentId: uid
├── childId: childId
├── title: string
└── ...
```

## 🚨 Common Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Verify setup
npm run verify

# Deploy Firestore rules
firebase deploy --only firestore:rules
```

## 📞 Emergency Debugging

1. **Can't log in?**
   - Check Firebase API key in .env
   - Verify Google provider is enabled
   - Check authorized domains

2. **Can't save data?**
   - Deploy Firestore rules
   - Check Firestore is enabled
   - Verify user document was created

3. **Deployed but broken?**
   - Check environment variables in Vercel
   - Check authorized domain includes your Vercel URL
   - Verify Firestore rules allow your user

4. **CORS Error?**
   - Add your domain to Firebase → Authentication → Authorized domains

## 📚 Where to Find Things

| Need | File |
|------|------|
| Quick overview | `GETTING_STARTED.md` |
| Step-by-step | `QUICK_START.md` |
| Full details | `PRODUCTION_SETUP.md` |
| Vercel deployment | `DEPLOY_TO_VERCEL.md` |
| Pre-flight checks | `DEPLOYMENT_CHECKLIST.md` |
| What changed | `IMPLEMENTATION_SUMMARY.md` |
| This reference | `QUICK_REFERENCE.md` |

## ✨ What's New

1. **Enhanced AuthContext.jsx** - Automatic user document creation
2. **firestore.rules** - Security rules for data protection
3. **.env.example** - Environment variable template
4. **.gitignore** - Protects secrets from GitHub
5. **vite.config.js** - Production optimizations
6. **7 documentation files** - Complete setup guides
7. **verify-setup.js** - Automated verification

## 🎯 Next Action Items

1. [ ] Create Firebase project
2. [ ] Add Firebase credentials to `.env`
3. [ ] Run `npm run verify`
4. [ ] Test locally with `npm run dev`
5. [ ] Push to GitHub
6. [ ] Deploy to Vercel with env variables
7. [ ] Deploy Firestore rules
8. [ ] Test production deployment

---

**Ready to go live? Follow `DEPLOY_TO_VERCEL.md` next!**
