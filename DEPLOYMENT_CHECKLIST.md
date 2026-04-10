# SparkleQuest Deployment Checklist

Use this checklist to ensure your app is production-ready before publishing.

## Pre-Deployment ✓

### Firebase Setup
- [ ] Firebase project created (`https://console.firebase.google.com`)
- [ ] Google Authentication enabled in Firebase
- [ ] Firestore database created in production mode
- [ ] Security rules published from `firestore.rules`
- [ ] Firebase config obtained from Project Settings

### Local Development
- [ ] `.env` file created with all Firebase credentials
- [ ] `.env` added to `.gitignore` ✓ (already done)
- [ ] Local build succeeds: `npm run build`
- [ ] Local preview works: `npm run preview`
- [ ] Google sign-in works on localhost:5173
- [ ] Can create and track child profiles locally

### Code Quality
- [ ] No console.error() debugging left in code
- [ ] No hardcoded API keys or secrets
- [ ] All imports are used
- [ ] No commented-out code blocks left

---

## Deployment to Vercel ✓

### GitHub Setup
- [ ] Code pushed to GitHub: `manjunaths222/sparklequest`
- [ ] All sensitive files in `.gitignore`
- [ ] Clear commit history (no accidental secrets committed)

### Vercel Configuration
- [ ] Vercel project created
- [ ] GitHub repo connected
- [ ] Environment variables added:
  - [ ] VITE_FIREBASE_API_KEY
  - [ ] VITE_FIREBASE_AUTH_DOMAIN
  - [ ] VITE_FIREBASE_PROJECT_ID
  - [ ] VITE_FIREBASE_STORAGE_BUCKET
  - [ ] VITE_FIREBASE_MESSAGING_SENDER_ID
  - [ ] VITE_FIREBASE_APP_ID
- [ ] Build succeeds on Vercel
- [ ] Deployment URL obtained (e.g., `sparklequest-xxx.vercel.app`)

---

## Post-Deployment ✓

### OAuth Configuration
- [ ] Added `localhost:5173` to Firebase Authorized Domains
- [ ] Added `127.0.0.1:5173` to Firebase Authorized Domains
- [ ] Added Vercel production domain to Firebase Authorized Domains
- [ ] Waited 1-2 minutes for Firebase to propagate

### Testing Production
- [ ] Can access production URL
- [ ] Google sign-in works on production domain
- [ ] User document created in Firestore
- [ ] Can create child profile
- [ ] Can track daily habits
- [ ] Data persists in Firestore
- [ ] Page refresh loads existing data
- [ ] Sign-out works correctly
- [ ] Sign-in after sign-out works

### Monitoring
- [ ] Checked Vercel deployment logs (no errors)
- [ ] Checked browser console (no errors)
- [ ] Checked Firestore Collections (data appearing)
- [ ] Tested with multiple user accounts

---

## Optional Enhancements

- [ ] Custom domain configured in Vercel
- [ ] Custom domain added to Firebase Authorized Domains
- [ ] Google Analytics enabled (Firebase Console)
- [ ] Firestore backups enabled
- [ ] Vercel analytics viewed
- [ ] Error tracking added (Sentry or similar)
- [ ] Performance monitoring enabled

---

## Production Checklist

Before considering fully production-ready:

- [ ] All tests pass
- [ ] Error handling works gracefully
- [ ] Network errors show friendly messages
- [ ] Loading states display correctly
- [ ] Mobile responsive and tested
- [ ] Accessibility standards met
- [ ] No API keys exposed in source code
- [ ] HTTPS enforced (automatic on Vercel)

---

## Post-Launch Maintenance

- [ ] Monitor error logs daily
- [ ] Check Firestore usage metrics
- [ ] Review user feedback
- [ ] Plan version updates
- [ ] Keep dependencies updated

---

## Rollback Plan

If something breaks in production:

1. Check Vercel deployment logs
2. Check Firebase Rules and database
3. Redeploy previous version:
   - Vercel Dashboard → Deployments → Redeploy
4. Or push fix to main branch:
   - `git push origin main`
   - Vercel auto-deploys
5. Check Firebase data integrity

---

## Quick Verification Commands

```bash
# Build locally
npm run build

# Check for unused dependencies
npm audit

# List environment variables (for debugging)
grep "VITE_" .env | grep -v "^#"

# Verify build artifacts
ls -la dist/
```

---

## Contact & Support

- Firebase Issues: https://firebase.google.com/support
- Vercel Issues: https://vercel.com/help
- GitHub Issues: Add issue to your repo

Good luck! 🚀
