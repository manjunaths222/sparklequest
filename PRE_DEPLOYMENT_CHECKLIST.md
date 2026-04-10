# Pre-Deployment Checklist - Production Ready

Use this checklist to ensure everything is ready before deploying to Vercel.

---

## Phase 1: Local Verification (5 minutes)

- [ ] **Clone/Update Repository**
  ```bash
  git clone https://github.com/manjunaths222/sparklequest.git
  cd sparklequest
  git checkout production-ready-website  # or main
  ```

- [ ] **Install Dependencies**
  ```bash
  npm install
  ```

- [ ] **Run Verification Script**
  ```bash
  npm run verify
  ```
  Expected output: All checks should pass ✓

- [ ] **Test Locally (Optional)**
  ```bash
  npm run dev
  # Visit http://localhost:5173
  # Test basic navigation (should work without Firebase)
  ```

- [ ] **Build Locally**
  ```bash
  npm run build
  ```
  Expected: `dist/` folder created with no errors

---

## Phase 2: Firebase Setup (10 minutes)

### Create Firebase Project

- [ ] Go to https://console.firebase.google.com
- [ ] Click "Create Project" or select existing project
- [ ] Project Name: `sparklequest` or similar
- [ ] Accept terms and create

### Enable Firebase Services

- [ ] **Authentication**
  - Go to "Authentication"
  - Click "Get Started"
  - Enable "Google" provider
  - Copy your Web SDK configuration (save it temporarily)

- [ ] **Firestore Database**
  - Go to "Firestore Database"
  - Click "Create Database"
  - Choose region: `us-central1` (or closest to users)
  - Start in "Production Mode"
  - Click "Create"

- [ ] **Get Your Firebase Credentials**
  - Go to Project Settings (gear icon)
  - Copy these values to a safe location:
    - [ ] `VITE_FIREBASE_API_KEY`
    - [ ] `VITE_FIREBASE_AUTH_DOMAIN`
    - [ ] `VITE_FIREBASE_PROJECT_ID`
    - [ ] `VITE_FIREBASE_STORAGE_BUCKET`
    - [ ] `VITE_FIREBASE_MESSAGING_SENDER_ID`
    - [ ] `VITE_FIREBASE_APP_ID`

### Deploy Firestore Rules

- [ ] Go to Firestore Database → Rules
- [ ] Copy contents of `firestore.rules` from the project
- [ ] Paste into Firebase Rules editor
- [ ] Click "Publish"
- [ ] Verify rules are active (no errors)

---

## Phase 3: GitHub Preparation (5 minutes)

- [ ] **Commit Production Code**
  ```bash
  git add .
  git commit -m "chore: production-ready deployment"
  git push origin production-ready-website  # or main
  ```

- [ ] **Verify All Files Committed**
  - [ ] `src/contexts/AuthContext.jsx` ✓
  - [ ] `vite.config.js` ✓
  - [ ] `firestore.rules` ✓
  - [ ] `.env.example` ✓
  - [ ] `verify-setup.js` ✓
  - [ ] All documentation files ✓

- [ ] **Verify .env is NOT committed**
  ```bash
  git status
  # Should NOT show .env
  ```

---

## Phase 4: Vercel Connection (10 minutes)

### Connect Repository

- [ ] Visit https://vercel.com/dashboard
- [ ] Sign in with GitHub (or create account)
- [ ] Click "Add New" → "Project"
- [ ] Click "Import Git Repository"
- [ ] Search for `manjunaths222/sparklequest`
- [ ] Click "Import"

### Configure Project

- [ ] **Set Project Name**
  - [ ] Name: `sparklequest` (or your preference)

- [ ] **Select Root Directory**
  - [ ] Should be `.` (root)
  - [ ] Build command: `npm run build` (default)
  - [ ] Output directory: `dist` (default)

- [ ] **Framework Detection**
  - [ ] Should detect Vite
  - [ ] Click "Deploy" (don't click yet, see next phase first!)

---

## Phase 5: Environment Variables (10 minutes)

### Before Clicking Deploy, Add Environment Variables

**DO NOT PROCEED WITH DEPLOYMENT UNTIL THIS IS DONE**

On the Vercel import screen:

- [ ] Click "Environment Variables"
- [ ] Add each variable (6 total):

  ```
  VITE_FIREBASE_API_KEY = [your_api_key]
  VITE_FIREBASE_AUTH_DOMAIN = [your_auth_domain]
  VITE_FIREBASE_PROJECT_ID = [your_project_id]
  VITE_FIREBASE_STORAGE_BUCKET = [your_storage_bucket]
  VITE_FIREBASE_MESSAGING_SENDER_ID = [your_messaging_sender_id]
  VITE_FIREBASE_APP_ID = [your_app_id]
  ```

- [ ] For each variable, select:
  - [ ] ✓ Production
  - [ ] ✓ Preview
  - [ ] ✓ Development (optional)

- [ ] Verify all 6 variables are added

---

## Phase 6: Deploy to Production (5 minutes)

- [ ] **Click "Deploy"** button
- [ ] Wait for build to complete (typically 2-3 minutes)
- [ ] Watch build logs in real-time
- [ ] Expected output: "✓ Deployed successfully"

### Monitor Deployment

- [ ] Go to Deployments tab
- [ ] Click on the new deployment
- [ ] Verify "Status" is "Ready"
- [ ] Copy the deployment URL (format: `https://sparklequest.vercel.app`)

---

## Phase 7: Configure OAuth Domains (5 minutes)

### Add Vercel Domain to Firebase

- [ ] Go to https://console.firebase.google.com
- [ ] Navigate to "Authentication" → "Settings"
- [ ] Scroll to "Authorized Domains"
- [ ] Click "Add Domain"

- [ ] **Add Production Domain**
  - [ ] Copy your Vercel deployment URL
  - [ ] Example: `sparklequest.vercel.app`
  - [ ] Click "Add"

- [ ] **Add Local Development Domains** (optional)
  - [ ] `localhost:5173`
  - [ ] `localhost:3000`
  - [ ] Click "Add" for each

- [ ] **Save and Verify**
  - [ ] Green checkmark appears next to each domain
  - [ ] No errors shown

---

## Phase 8: Production Testing (10 minutes)

### Visit Your Live Site

- [ ] Copy Vercel deployment URL
- [ ] Paste into browser: `https://sparklequest.vercel.app`
- [ ] Site loads without errors

### Test User Authentication

- [ ] Click "Sign in with Google"
- [ ] Complete Google OAuth flow
- [ ] You're redirected to app dashboard
- [ ] No console errors (F12 → Console)

### Test Core Functionality

- [ ] Add a child (with name and age)
- [ ] Verify data appears on page
- [ ] Refresh page - data persists
- [ ] Add a task/quest
- [ ] Mark task complete
- [ ] Log out
- [ ] Log back in
- [ ] Data is still there

### Verify Performance

- [ ] Page loads in < 3 seconds
- [ ] No network errors
- [ ] Images load properly (if any)
- [ ] Mobile responsive (test on phone if possible)

---

## Phase 9: Security Verification

- [ ] **Check HTTPS**
  - [ ] URL is `https://` (not http)
  - [ ] Padlock icon in browser

- [ ] **Verify No Secrets in Code**
  - [ ] Go to GitHub: `Settings` → `Secrets and variables`
  - [ ] Verify `.env` is NOT in repository
  - [ ] Verify no API keys in any files

- [ ] **Check Firebase Rules**
  - [ ] Go to Firestore: Rules tab
  - [ ] Verify `firestore.rules` is deployed
  - [ ] Rules prevent unauthorized access

- [ ] **Monitor Vercel Security**
  - [ ] Go to Vercel Dashboard → Settings
  - [ ] Enable "Security" notifications
  - [ ] Review any warnings

---

## Phase 10: Post-Launch

- [ ] **Set Up Monitoring**
  - [ ] Vercel Dashboard → Analytics (enable)
  - [ ] Set up error alerts
  - [ ] Monitor daily traffic

- [ ] **Document Configuration**
  - [ ] Save Firebase Project ID
  - [ ] Save Vercel Project URL
  - [ ] Share team access if needed

- [ ] **Share Live URL**
  - [ ] Send to stakeholders
  - [ ] Collect feedback
  - [ ] Monitor for bugs

- [ ] **Set Up Backups** (optional)
  - [ ] Firebase Automatic Backups
  - [ ] GitHub branch protection

---

## Troubleshooting

### If Build Fails

1. Check Vercel build logs for specific error
2. Run `npm run build` locally to debug
3. Commit fix and push
4. Vercel will auto-redeploy

### If Google Login Fails

1. Verify Firebase credentials are correct
2. Check Vercel domain is in Firebase Authorized Domains
3. Check browser console for specific error
4. Verify Google provider is enabled in Firebase

### If Data Doesn't Save

1. Open browser DevTools (F12)
2. Check Network tab for Firebase calls
3. Check Firestore rules are deployed
4. Verify Firestore database has no quota limits

---

## Success Criteria

You're done when ALL of these are true:

✅ Site loads on Vercel URL
✅ Google login works
✅ User is created in Firestore
✅ Data persists across page reloads
✅ Can add/edit/delete items
✅ Page loads fast
✅ No console errors
✅ HTTPS is active
✅ Team can access the site

---

## Need Help?

| Issue | Resource |
|-------|----------|
| Firebase questions | `PRODUCTION_SETUP.md` |
| Vercel questions | `VERCEL_DEPLOYMENT_STEPS.md` |
| Commands | `QUICK_REFERENCE.md` |
| Technical details | `IMPLEMENTATION_SUMMARY.md` |

**Time to complete:** ~60 minutes for first-time setup
**Next: Follow `VERCEL_DEPLOYMENT_STEPS.md` for detailed instructions**
