# Quick Start Guide - SparkleQuest

Get SparkleQuest up and running in 10 minutes!

## 1️⃣ Create Firebase Project (2 minutes)

1. Go to https://console.firebase.google.com
2. Click **"Create a project"** → Name it `sparklequest`
3. Accept terms and click **"Create project"**
4. Once created:
   - Go to **Authentication** → Click **Get started** → Select **Google** → Toggle **Enable**
   - Go to **Firestore Database** → Click **Create database** → Select **Production mode** → Region: **us-central1**

## 2️⃣ Get Firebase Config (1 minute)

1. Click ⚙️ (Settings) in top right
2. Go to **Project Settings**
3. Scroll down to **Your apps** section
4. Copy all values from the Web app config

## 3️⃣ Configure Your Project (2 minutes)

1. Create `.env` file in project root:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and paste your Firebase credentials:
   ```
   VITE_FIREBASE_API_KEY=your_value_here
   VITE_FIREBASE_AUTH_DOMAIN=your_value_here
   VITE_FIREBASE_PROJECT_ID=your_value_here
   VITE_FIREBASE_STORAGE_BUCKET=your_value_here
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_value_here
   VITE_FIREBASE_APP_ID=your_value_here
   ```

## 4️⃣ Set Up Firestore Security (1 minute)

1. Go to Firebase Console → **Firestore Database** → **Rules** tab
2. Copy the entire content of `/firestore.rules` file in your project
3. Paste it into the Firestore Rules editor
4. Click **"Publish"**

## 5️⃣ Test Locally (2 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` and test Google sign-in!

## 6️⃣ Verify Setup (1 minute)

```bash
npm run verify
```

This checks that everything is configured correctly.

## 7️⃣ Deploy to Vercel (When ready)

See [PRODUCTION_SETUP.md](./PRODUCTION_SETUP.md) for detailed deployment instructions.

---

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| **"Firebase config error"** | Check all VITE_FIREBASE_* values in .env are correct |
| **"Can't sign in"** | Add `localhost:5173` to Firebase Authorized Domains |
| **"npm ERR!"** | Run `npm install` again |
| **"Build failed"** | Check all env vars are set with `npm run verify` |

---

## Next Steps

✅ Local development working?
→ Deploy to Vercel (see PRODUCTION_SETUP.md)

✅ Production domain ready?
→ Add domain to Firebase Authorized Domains

✅ Everything working?
→ Congratulations! Share your app! 🎉

---

**Need help?** Check the [full setup guide](./PRODUCTION_SETUP.md) or [troubleshooting](./README.md#troubleshooting)
