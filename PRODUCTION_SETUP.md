# SparkleQuest Production Setup Guide

This guide walks you through setting up SparkleQuest with Firebase and deploying it to Vercel.

## Prerequisites

- Firebase project (free tier is fine)
- Vercel account
- GitHub account (for deployment)

---

## Step 1: Firebase Project Setup

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **"Create a project"**
3. Project name: `sparklequest`
4. Accept Firebase terms
5. Disable Google Analytics (optional)
6. Click **"Create project"**

Wait for project creation to complete (~1 minute).

### 1.2 Enable Google Authentication

1. In Firebase Console, go to **Authentication** (left sidebar)
2. Click **"Get started"**
3. Click **Google** provider
4. Toggle **Enable** switch
5. Select a support email
6. Click **Save**

### 1.3 Create Firestore Database

1. In Firebase Console, go to **Firestore Database** (left sidebar)
2. Click **"Create database"**
3. Select **Production mode** (we'll set security rules)
4. Choose region: **us-central1** (or closest to you)
5. Click **"Enable"**

Wait for database creation (~1 minute).

### 1.4 Add Security Rules

1. In Firestore, go to **Rules** tab
2. Replace the content with the rules from `/firestore.rules` in the project
3. Click **"Publish"**

### 1.5 Get Firebase Configuration

1. Go to **Project Settings** (⚙️ icon, top right)
2. Scroll to **"Your apps"** section
3. Find the Web app (or create one if needed)
4. Copy the config values:
   ```
   apiKey
   authDomain
   projectId
   storageBucket
   messagingSenderId
   appId
   ```

---

## Step 2: Local Development Setup

### 2.1 Create Environment File

1. In the project root, create a new file: `.env`
2. Paste your Firebase config:
   ```
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

### 2.2 Test Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run build

# Run preview
npm run preview
```

Visit `http://localhost:4173` and test Google sign-in.

---

## Step 3: Configure OAuth Redirect URLs

### 3.1 Add Localhost (for local testing)

1. In Firebase Console → **Authentication** → **Settings**
2. Scroll to **Authorized domains**
3. Click **"Add domain"**
4. Add: `localhost:5173`
5. Add: `127.0.0.1:5173`

### 3.2 Deploy to Vercel First (get production URL)

See Step 4 below.

---

## Step 4: Deploy to Vercel

### Option A: Vercel GitHub Integration (Recommended)

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Production ready setup"
   git push origin main
   ```

2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click **"New Project"**
4. Select your GitHub repo: `sparklequest`
5. Click **"Import"**
6. Under **Environment Variables**, add all `VITE_FIREBASE_*` variables:
   - Click **"Add New"**
   - Name: `VITE_FIREBASE_API_KEY`, Value: `[your_value]`
   - Repeat for all 6 variables
7. Click **"Deploy"**

Wait for deployment to complete.

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to production
vercel --prod
```

Then add environment variables in Vercel dashboard.

---

## Step 5: Configure Production OAuth

### 5.1 Get Production URL

After deployment, Vercel shows your URL: `https://sparklequest-xxx.vercel.app`

### 5.2 Add to Firebase Authorized Domains

1. In Firebase Console → **Authentication** → **Settings**
2. Scroll to **Authorized domains**
3. Click **"Add domain"**
4. Add your Vercel domain (without `https://`): `sparklequest-xxx.vercel.app`

Wait ~1-2 minutes for Firebase to recognize the domain.

### 5.3 Update Google OAuth Consent Screen

1. In Firebase Console → **Authentication** → **Settings**
2. Go to **OAuth consent screen**
3. Click **"Edit app"**
4. Add your app icon (optional)
5. Update authorized domains if needed
6. Click **"Save and continue"**

---

## Step 6: Testing Production

1. Visit your Vercel deployment URL
2. Click **"Sign in with Google"**
3. Complete the Google sign-in flow
4. You should see your profile appear
5. Create a child profile and track daily habits
6. Check Firestore to verify data is being saved

---

## Troubleshooting

### "Sign-in popup was blocked"
- Check browser console (F12) for errors
- Ensure domain is in Firebase authorized domains
- Try incognito mode

### "User document not created"
- Check Firestore → Collections → users
- Verify Firestore Rules are published correctly
- Check browser console for permission errors

### "Build failed on Vercel"
- Check Vercel build logs
- Ensure all VITE_FIREBASE_* env vars are set
- Run `npm run build` locally to verify

### "Deployment URL changed"
- Each redeploy might get a new URL
- Update Firebase authorized domains with the new URL

---

## Security Notes

✅ Firebase API key is public (this is normal and secure)  
✅ Security is enforced by Firestore Rules  
✅ All user data is private and encrypted  
✅ Passwords never transmitted (OAuth only)  
✅ HTTPS enforced by Vercel  

---

## Next Steps

1. **Enable Google Analytics** (optional):
   - Firebase Console → Analytics → Enable

2. **Set up backups** (recommended):
   - Firebase Console → Backups → Enable daily backups

3. **Monitor usage**:
   - Firebase Console → Overview → Usage metrics
   - Vercel Dashboard → Analytics tab

4. **Add custom domain** (optional):
   - Vercel → Settings → Domains
   - Point DNS to Vercel
   - Update Firebase authorized domains

---

## Support

For issues:
- Check browser console (F12 → Console tab)
- Check Vercel deployment logs
- Check Firebase Security Rules are correct
- Try clearing browser cache and cookies

Good luck! 🚀
