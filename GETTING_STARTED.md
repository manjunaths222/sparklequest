# Getting Started with SparkleQuest

Welcome to SparkleQuest! This guide helps you set up and deploy your habit-tracking app.

## 📚 Documentation Map

Choose your path based on where you are in the process:

### 🆕 I'm Starting Fresh
→ **Start here:** [QUICK_START.md](./QUICK_START.md) (10 minutes)

This is the fastest way to get up and running locally.

### 🔧 I Need Detailed Setup Instructions
→ **Read next:** [PRODUCTION_SETUP.md](./PRODUCTION_SETUP.md)

Complete step-by-step guide with explanations for Firebase and local setup.

### 🚀 I'm Ready to Deploy
→ **Follow:** [DEPLOY_TO_VERCEL.md](./DEPLOY_TO_VERCEL.md)

Comprehensive deployment instructions for Vercel with troubleshooting.

### ✅ I Want a Pre-Launch Checklist
→ **Use:** [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)

Verify everything is ready before going live.

### 📖 I Need General Information
→ **Read:** [README.md](./README.md)

Overview of features, tech stack, and project structure.

### 🐛 Something Went Wrong
→ **Check:** [Troubleshooting in README](./README.md#troubleshooting)

Common issues and quick fixes.

---

## 🎯 Recommended Reading Order

```
1. This file (you are here)
   ↓
2. QUICK_START.md (5-10 min)
   ↓
3. PRODUCTION_SETUP.md (understanding)
   ↓
4. DEPLOY_TO_VERCEL.md (deployment)
   ↓
5. DEPLOYMENT_CHECKLIST.md (verify)
```

---

## 🚀 Quick Commands

```bash
# Verify everything is set up correctly
npm run verify

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔑 Key Requirements

Before you start, make sure you have:

- ✅ Node.js 16+ installed
- ✅ Git installed
- ✅ GitHub account (for deployment)
- ✅ Firebase account (free tier is fine)
- ✅ Vercel account (free tier is fine)
- ✅ Google account (for testing OAuth)

---

## 📋 What You'll Need to Do

### Phase 1: Local Setup (30 minutes)
1. Clone the repo (done ✓)
2. Create Firebase project
3. Get Firebase credentials
4. Create `.env` file with credentials
5. Deploy Firestore rules
6. Test locally with `npm run dev`

### Phase 2: Production Deployment (15 minutes)
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy
5. Configure Firebase authorized domain
6. Test production

### Phase 3: Go Live (5 minutes)
1. Verify everything works
2. Share your URL
3. Monitor for issues

**Total time: ~1 hour**

---

## 💡 Pro Tips

### Development
- Use `npm run dev` for hot reload (changes update instantly)
- Check browser console (F12) for errors
- Firebase emulator can be added later for testing

### Deployment
- Start with Vercel (easiest, free)
- Custom domain can be added after launch
- Environment variables are secure in Vercel (not exposed)

### Security
- Never commit `.env` file (already in `.gitignore`)
- Firebase API key is public (security via Firestore Rules)
- Firestore Rules prevent unauthorized data access

---

## 🆘 Getting Help

### If You Get Stuck

1. **Check the relevant guide** for your current step
2. **Search for error message** in the troubleshooting section
3. **Check browser console** (F12 → Console tab)
4. **Check Vercel logs** if deployment failed
5. **Check Firebase Console** for database issues

### Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

---

## ✨ Features You'll Have

Once fully set up, you'll have:

✅ Google Authentication (no passwords to manage)
✅ Real-time Database (Firebase Firestore)
✅ Multi-child tracking (one parent account, multiple kids)
✅ Daily habit tracking (stars, hearts, uh-ohs)
✅ Monthly reward cards (scratch-off rewards)
✅ Beautiful animations (Framer Motion)
✅ Theme customization (per child)
✅ Mobile responsive (works on all devices)
✅ Secure (Firebase Rules enforce access control)
✅ Production ready (optimized for performance)

---

## 📊 Project Structure

```
sparklequest/
├── src/
│   ├── components/          # Reusable UI parts
│   ├── contexts/            # Auth and Data state
│   ├── pages/               # App screens
│   ├── styles/              # CSS styling
│   ├── utils/               # Helper functions
│   ├── App.jsx              # Main app
│   └── firebase.js          # Firebase setup
│
├── QUICK_START.md           # ⭐ Start here
├── PRODUCTION_SETUP.md      # Detailed setup
├── DEPLOY_TO_VERCEL.md      # Deployment guide
├── DEPLOYMENT_CHECKLIST.md  # Pre-launch check
├── README.md                # General info
├── .env.example             # Template (rename to .env)
├── firestore.rules          # Security rules
└── verify-setup.js          # Setup verification
```

---

## ⏱️ Time Estimates

| Task | Time |
|------|------|
| Create Firebase project | 5 min |
| Set up local environment | 10 min |
| Configure Firestore | 5 min |
| Test locally | 5 min |
| Deploy to Vercel | 10 min |
| Configure production domain | 5 min |
| Final testing | 5 min |
| **Total** | **~45 min** |

---

## ✅ Verification Checklist

Before starting, verify:

- [ ] You can access this file and other docs
- [ ] You have Node.js 16+ installed: `node --version`
- [ ] You have Git installed: `git --version`
- [ ] You have Firebase account: [console.firebase.google.com](https://console.firebase.google.com)
- [ ] You have Vercel account: [vercel.com](https://vercel.com)

---

## 🎉 Next Steps

**Ready to begin?**

👉 **[Go to QUICK_START.md →](./QUICK_START.md)**

This will walk you through the entire setup in ~10 minutes.

---

## Questions?

- 📖 Check the relevant guide
- 🔍 Search for your error message
- 💬 Check browser console for errors
- 📊 Check logs in Vercel/Firebase console

---

**Made with ❤️ for happy habits! ✨**

Good luck launching SparkleQuest! 🚀
