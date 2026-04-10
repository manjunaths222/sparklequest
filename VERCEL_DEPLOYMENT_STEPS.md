# Vercel Deployment - Step by Step Guide

## Overview
This guide walks you through connecting your GitHub repository to Vercel and deploying SparkleQuest to production.

**Estimated Time:** 15-20 minutes
**Current Status:** Production-ready code is ready to deploy

---

## Step 1: Verify Your Firebase Credentials

Before connecting to Vercel, make sure you have your Firebase configuration ready:

```
✓ Project ID
✓ API Key
✓ Auth Domain
✓ Database URL
✓ Storage Bucket
```

**Save this information** - you'll need it in Step 4.

---

## Step 2: Push Code to GitHub

Your production code is ready. Push it to GitHub:

```bash
# Navigate to your project
cd sparklequest

# Add all changes
git add .

# Commit with a descriptive message
git commit -m "chore: production-ready setup with Google Auth and Firebase integration"

# Push to production-ready-website branch
git push origin production-ready-website

# Or push to main if you want production on main
git push origin main
```

**Expected files to commit:**
- `src/contexts/AuthContext.jsx` (enhanced)
- `vite.config.js` (optimized)
- `firestore.rules`
- `.env.example`
- `.gitignore`
- `verify-setup.js`
- All documentation files

**✓ Do NOT commit:**
- `.env` (this is in .gitignore)
- Any actual credentials

---

## Step 3: Connect GitHub to Vercel

### Option A: New Vercel Project

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Sign in (or create account) with GitHub

2. **Import Project**
   - Click "Add New" → "Project"
   - Click "Import Git Repository"
   - Find `manjunaths222/sparklequest`
   - Click "Import"

### Option B: Existing Vercel Project

1. **Go to Project Settings**
   - https://vercel.com/dashboard/prj_OxSUocpG37o7pRW5cvdwZSy1Gj9T/settings/git
   - Navigate to "Git" section

2. **Connect Repository**
   - Click "Edit"
   - Select `manjunaths222/sparklequest`
   - Choose branch: `production-ready-website` or `main`
   - Click "Save"

---

## Step 4: Configure Environment Variables

**This is critical for production!**

### In Vercel Dashboard:

1. **Go to Settings → Environment Variables**
   - URL: `https://vercel.com/dashboard/prj_OxSUocpG37o7pRW5cvdwZSy1Gj9T/settings/environment-variables`

2. **Add Each Firebase Variable**

   | Variable Name | Value | Source |
   |---------------|-------|--------|
   | `VITE_FIREBASE_API_KEY` | Your Firebase API Key | Firebase Console → Project Settings |
   | `VITE_FIREBASE_AUTH_DOMAIN` | Your Auth Domain | Firebase Console → Project Settings |
   | `VITE_FIREBASE_PROJECT_ID` | Your Project ID | Firebase Console → Project Settings |
   | `VITE_FIREBASE_STORAGE_BUCKET` | Your Storage Bucket | Firebase Console → Project Settings |
   | `VITE_FIREBASE_MESSAGING_SENDER_ID` | Your Sender ID | Firebase Console → Project Settings |
   | `VITE_FIREBASE_APP_ID` | Your App ID | Firebase Console → Project Settings |

3. **Set Environment for Each Variable**
   - ✓ Production
   - ✓ Preview
   - ✓ Development (optional)

4. **Save All Variables**

---

## Step 5: Get Firebase Config Values

### How to Get Your Firebase Credentials:

1. **Open Firebase Console**
   - https://console.firebase.google.com

2. **Select Your Project**

3. **Click Project Settings** (gear icon)
   - Bottom left of sidebar

4. **Go to "General" Tab**
   - Copy all values into the table above

**Example Firebase Config:**
```javascript
{
  apiKey: "AIzaSy...",
  authDomain: "myapp.firebaseapp.com",
  projectId: "myapp-abc123",
  storageBucket: "myapp-abc123.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
}
```

---

## Step 6: Configure Firebase Security Rules

Your Firestore rules are defined in `firestore.rules`. Deploy them:

### Via Firebase Console:

1. **Go to Firestore Database**
   - https://console.firebase.google.com/project/YOUR_PROJECT/firestore

2. **Click "Rules" Tab**

3. **Paste Contents of `firestore.rules`**

4. **Click "Publish"**

### Via Firebase CLI (Advanced):

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules --project YOUR_PROJECT_ID
```

---

## Step 7: Configure Google OAuth

### Add Authorized Domains:

1. **Go to Firebase Authentication**
   - https://console.firebase.google.com/project/YOUR_PROJECT/authentication

2. **Click "Settings" Tab**

3. **Add Your Vercel Domain to "Authorized Domains"**
   - Format: `yourapp.vercel.app`
   - Also add: `localhost:3000` (for local development)

4. **Save**

---

## Step 8: Deploy to Vercel

### Automatic Deployment:

Once environment variables are set, Vercel will automatically:
1. Detect the push to GitHub
2. Install dependencies
3. Build the project (`npm run build`)
4. Deploy to production

**You can watch the build in real-time:**
- Go to Deployments tab
- Click on the latest deployment
- Watch the build logs

### Manual Trigger (if needed):

1. Go to Deployments
2. Click "Redeploy"
3. Select "Use existing Build Cache"

---

## Step 9: Verify Production Deployment

### Test Your Live Site:

1. **Visit Your Vercel URL**
   - Check the Vercel dashboard for your deployment URL
   - Format: `https://sparklequest.vercel.app`

2. **Test Google Login**
   - Click "Sign in with Google"
   - Sign in with your Google account
   - Verify you're redirected to the app
   - Check that your user data appears

3. **Check Browser Console**
   - Press F12 → Console
   - No red errors should appear
   - Check network tab for successful API calls

4. **Test Core Features**
   - Add a child
   - Track tasks
   - Verify data persists on page reload
   - Log out and log back in

---

## Step 10: Monitor Production

### Setup Monitoring:

1. **Vercel Analytics**
   - Dashboard → Settings → Analytics
   - Enable "Web Analytics"

2. **Monitor Errors**
   - Dashboard → Settings → Monitoring
   - Enable "Error Tracking"

3. **Check Logs**
   - Deployments → Select deployment → View logs

---

## Troubleshooting

### "Build Failed"
- Check build logs in Vercel dashboard
- Ensure all environment variables are set
- Run `npm run build` locally to debug

### "Firebase Not Configured"
- Verify all `VITE_FIREBASE_*` variables are set
- Check they match your Firebase project
- Redeploy after adding variables

### "Google Login Not Working"
- Verify your Vercel domain is in Firebase Authorized Domains
- Check Firebase project has Google enabled in Authentication
- Check browser console for specific error

### "User Data Not Saving"
- Verify Firestore database is created
- Check Firestore rules are deployed
- Verify browser has internet connection
- Check Firebase quotas aren't exceeded

---

## Security Checklist

Before going fully live:

- [ ] All Firebase credentials are environment variables (never hardcoded)
- [ ] `.env` file is in `.gitignore` (not committed)
- [ ] Firestore rules are deployed and tested
- [ ] Google OAuth domain is verified
- [ ] HTTPS is enabled (automatic on Vercel)
- [ ] Build minification is enabled (in vite.config.js)
- [ ] Sourcemaps are disabled (in vite.config.js)
- [ ] All sensitive data is server-side

---

## Success Indicators

Your deployment is successful when:

✅ Site loads without console errors
✅ Google login works
✅ User document is created in Firestore
✅ Data persists across page reloads
✅ Can add/edit/delete children and tasks
✅ Performance is fast (< 3s page load)

---

## Need Help?

**Reference Guides:**
- Firebase Setup: `PRODUCTION_SETUP.md`
- Quick Reference: `QUICK_REFERENCE.md`
- Troubleshooting: `DEPLOYMENT_CHECKLIST.md`

**Support:**
- Vercel Docs: https://vercel.com/docs
- Firebase Docs: https://firebase.google.com/docs
- GitHub Issues: Create issue in your repo

---

## What's Next?

After successful deployment:

1. **Share your live site** with testers
2. **Monitor analytics** in Vercel dashboard
3. **Set up CI/CD** for automatic deployments
4. **Add custom domain** (optional)
5. **Configure email notifications** for errors

Congratulations! Your SparkleQuest app is now live! 🎉
