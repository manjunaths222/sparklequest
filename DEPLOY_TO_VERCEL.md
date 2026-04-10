# Deploy SparkleQuest to Vercel

Complete step-by-step guide for deploying to production.

## Prerequisites

✅ Firebase project created and configured
✅ Local `.env` file with Firebase credentials
✅ `npm run verify` passes all checks
✅ GitHub account and repo pushed

---

## Option A: Vercel GitHub Integration (Recommended)

### Step 1: Push Code to GitHub

```bash
# Ensure all changes are committed
git status

# Add all files
git add .

# Commit with descriptive message
git commit -m "feat: production ready with Firebase and Google Auth"

# Push to main branch
git push origin main
```

### Step 2: Connect to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"New Project"**
3. Click **"Continue with GitHub"** (if needed, authorize Vercel)
4. Find and select your repo: `manjunaths222/sparklequest`
5. Click **"Import"**

### Step 3: Configure Environment Variables

1. You'll see the "Import Project" page
2. Under **Environment Variables**, click **"Add New"**
3. Add all 6 Firebase environment variables:

   - **Name:** `VITE_FIREBASE_API_KEY`
     **Value:** (from your .env file)
   
   - **Name:** `VITE_FIREBASE_AUTH_DOMAIN`
     **Value:** (from your .env file)
   
   - **Name:** `VITE_FIREBASE_PROJECT_ID`
     **Value:** (from your .env file)
   
   - **Name:** `VITE_FIREBASE_STORAGE_BUCKET`
     **Value:** (from your .env file)
   
   - **Name:** `VITE_FIREBASE_MESSAGING_SENDER_ID`
     **Value:** (from your .env file)
   
   - **Name:** `VITE_FIREBASE_APP_ID`
     **Value:** (from your .env file)

4. Click **"Deploy"**

### Step 4: Wait for Deployment

Vercel will automatically build and deploy your app. This takes 2-5 minutes.

You'll see a ✅ when complete with a URL like: `https://sparklequest-abc123.vercel.app`

---

## Option B: Vercel CLI Deployment

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate.

### Step 3: Deploy

```bash
# Deploy to production
vercel --prod
```

### Step 4: Add Environment Variables

After deployment:

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your `sparklequest` project
3. Go to **Settings** → **Environment Variables**
4. Add all 6 `VITE_FIREBASE_*` variables
5. Click **"Redeploy"** to trigger a rebuild with the env vars

---

## Step 5: Get Your Production URL

After successful deployment, you'll have a URL like:
```
https://sparklequest-abc123.vercel.app
```

Save this URL - you'll need it next.

---

## Step 6: Configure Firebase for Production

### Add Authorized Domain

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your `sparklequest` project
3. Go to **Authentication** → **Settings**
4. Scroll to **Authorized domains**
5. Click **"Add domain"**
6. Enter your Vercel URL **without** `https://`:
   ```
   sparklequest-abc123.vercel.app
   ```
7. Click **"Add"**

⏳ Firebase may take 1-2 minutes to propagate the domain.

### Update OAuth Consent Screen (Optional)

1. In Firebase Console, go to **Authentication** → **Settings**
2. Click on **OAuth consent screen**
3. Update app information (optional):
   - App name: SparkleQuest
   - User support email: (your email)
   - App logo: (optional)
4. Click **"Save and continue"**

---

## Step 7: Test Production

1. Visit your Vercel URL: `https://sparklequest-abc123.vercel.app`
2. You should see the SparkleQuest app
3. Click **"Sign in with Google"**
4. Complete the Google sign-in
5. Create a child profile and test tracking a habit

### Verify Data Persistence

1. After creating data, go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to **Firestore Database**
4. Expand **Collections**
5. You should see your user data in the `users` collection

✅ If all works, you're live!

---

## Post-Deployment Checklist

- [ ] Vercel deployment successful (green checkmark)
- [ ] Can access Vercel URL without errors
- [ ] Google sign-in works on production domain
- [ ] Firebase authorized domain added
- [ ] Can create child profiles
- [ ] Can track daily habits
- [ ] Data appears in Firestore console
- [ ] Page refresh loads existing data
- [ ] Sign-out works
- [ ] Sign-in again works after sign-out

---

## Monitoring & Logs

### Check Deployment Logs

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select `sparklequest` project
3. Go to **Deployments** tab
4. Click the latest deployment
5. Go to **Logs** tab to see build and runtime logs

### Monitor Errors

```bash
# Check browser console (F12)
# Look for red error messages

# Check Vercel Analytics
# Dashboard → Project → Analytics tab
```

### Check Firebase Usage

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to **Overview** tab
4. Check **Usage** metrics

---

## Troubleshooting Deployments

### Build Failed on Vercel

**Check:** Vercel build logs
```
Deployments → Latest → Logs
```

**Common causes:**
- Missing environment variables → Add them in Vercel Settings
- Node version mismatch → Vercel uses Node 18+ by default
- Dependency issues → Try `npm install` locally, commit, redeploy

### "Sign-in Popup Blocked"

**Solution:** 
- Check browser console for Firebase errors
- Ensure domain is in Firebase Authorized Domains
- Wait 2-3 minutes for Firebase to recognize domain
- Try incognito mode

### "Permission Denied" when creating data

**Solution:**
- Check Firestore Rules are published (should show in Firebase → Firestore → Rules)
- Check user is authenticated (should see user email)
- Check browser console for specific error message
- Verify Firestore is in **Production mode** (not test mode)

### "Can't access Vercel URL"

**Solution:**
- Check Vercel build succeeded (green checkmark)
- Check deployment status: Deployments → Latest
- Wait 2-3 minutes for DNS propagation
- Try hard refresh: Ctrl+F5 (or Cmd+Shift+R on Mac)

---

## Next Steps

### Custom Domain (Optional)

1. Go to Vercel Dashboard → Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Add custom domain to Firebase Authorized Domains

### Enable Analytics (Optional)

1. Firebase Console → Analytics (left sidebar)
2. Click **"Get started"** → Follow setup
3. Monitor user engagement and retention

### Set Up Monitoring (Optional)

1. Consider adding error tracking:
   - [Sentry](https://sentry.io)
   - [LogRocket](https://logrocket.com)
   - [Datadog](https://www.datadoghq.com)

---

## Rollback Plan

If something breaks in production:

### Option 1: Quick Redeploy

1. Go to Vercel Dashboard → Deployments
2. Find previous working deployment
3. Click the 3-dots menu
4. Click **"Redeploy"**

### Option 2: Git Push Rollback

```bash
# Revert to previous commit
git log --oneline                    # See commits
git revert <commit-hash>             # Revert specific commit
git push origin main                 # Vercel auto-deploys
```

### Option 3: Firebase Data Integrity

If user data is affected:
1. Firebase Console → Firestore → Export data (backup)
2. Contact Firebase support if needed
3. Firestore has automatic backups enabled

---

## Performance Tips

### Optimize Build Size

Your app is already optimized with:
- ✅ Code splitting (Firebase in separate chunk)
- ✅ Minification enabled
- ✅ Sourcemaps disabled
- ✅ Gzip compression on Vercel

### Monitor Performance

1. Vercel Dashboard → Analytics → Web Vitals
2. Check Core Web Vitals:
   - LCP (Largest Contentful Paint)
   - FID (First Input Delay)
   - CLS (Cumulative Layout Shift)

---

## Security Checklist

✅ `.env` not committed to Git (in `.gitignore`)
✅ Firestore Security Rules published
✅ Firebase API key is public (normal, security via rules)
✅ No passwords transmitted (OAuth only)
✅ HTTPS enforced by Vercel
✅ User data encrypted in transit
✅ User permissions restricted by Firestore Rules

---

## Support

**Issue?** Check these:

1. [Vercel Troubleshooting](https://vercel.com/help)
2. [Firebase Documentation](https://firebase.google.com/docs)
3. This guide's Troubleshooting section
4. Check logs: Browser console (F12) and Vercel logs

---

## Celebrate! 🎉

Your app is now live! Share it with others:

```
🚀 SparkleQuest is live at: https://sparklequest-xxx.vercel.app
```

Good luck! ✨
