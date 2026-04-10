# ✨ SparkleQuest — Setup Guide

> A magical daily habit tracker for kids, with Google login, beautiful themes, daily star/heart tracking, and monthly scratch card rewards!

---

## 🚀 Quick Start (3 Steps)

### Step 1 — Set up Firebase

1. Go to **https://console.firebase.google.com** and sign in with your Google account
2. Click **"Add project"** → name it `sparklequest` (or anything) → click through to create
3. In the left sidebar, click **"Authentication"** → **"Get started"** → click **"Google"** → toggle **Enable** → Save
4. In the left sidebar, click **"Firestore Database"** → **"Create database"** → choose **"Start in production mode"** → pick a region closest to you → Done
5. In the left sidebar, click the ⚙️ gear icon → **"Project settings"**
6. Scroll to **"Your apps"** → click **"</> Web"** → name your app → click **"Register app"**
7. You'll see a `firebaseConfig` object — **copy those values**

### Step 2 — Configure the project

1. Open the `kids-star-motivator` folder
2. Rename `.env.example` → `.env`
3. Fill in your Firebase values:

```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### Step 3 — Install & run locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser — you're live! 🎉

---

## 🌐 Deploy to the Web (Free)

### Option A — Netlify (Recommended)

1. Run `npm run build` to create the `dist/` folder
2. Go to **https://netlify.com** → sign up free → click **"Add new site"** → **"Deploy manually"**
3. Drag your `dist/` folder into the Netlify drop zone
4. In Netlify dashboard → **Site settings** → **Environment variables** → add all your `VITE_FIREBASE_*` variables
5. Re-deploy — your site is live at a `*.netlify.app` URL!

### Option B — Vercel

1. Push this folder to a GitHub repo
2. Go to **https://vercel.com** → **"New Project"** → import your repo
3. Add environment variables in project settings
4. Deploy — live at a `*.vercel.app` URL!

> **Important for Google OAuth:** After deploying, go back to Firebase Console → Authentication → Settings → **Authorized domains** → add your Netlify/Vercel domain

---

## 🎮 How to Use the App

### For Parents
1. **Sign in** with Google
2. **Add a child** — enter their name, age, and pick a fun theme
3. Each day, tap their card → **Track Today** to enter stars/hearts/angry marks
4. Use **History (📅)** to backfill previous days you missed
5. At month end, tap **Scratch Card (🎁)** to reveal the reward!

### Scoring System
| Symbol | Meaning | Points |
|--------|---------|--------|
| ⭐ Star (max 5/day) | Great behaviour | +2 pts each |
| 💖 Heart (max 3/day) | Extra love moments | +1 pt each |
| 😤 Uh-oh (max 3/day) | Bad behaviour | -1 pt each |

### Monthly Rewards (Tiers)
Performance % determines the activity target:
- **Tier 1** (30%+): Park Visit 🌳
- **Tier 2** (45%+): Trekking Trip 🥾
- **Tier 3** (60%+): Restaurant 🍽️
- **Tier 4** (75%+): Movie Theatre 🎬
- **Tier 5** (90%+): Play Area 🎡
- **Tier 6** (100%): Mall Visit / Long Drive 🛍️

*All tiers, gifts, and limits are configurable in ⚙️ Settings!*

---

## 🎨 Available Themes

| Theme | Character | Vibe |
|-------|-----------|------|
| 🌿 Jungle Adventure | 🦁 Lion | Wild & adventurous |
| 🧚 Fairy Tales | 👸 Princess | Magical & dreamy |
| ❄️ Frozen Kingdom | ⛄ Snowman | Cool & icy |
| 🕷️ Spiderman | 🦸 Hero | Action-packed |
| ⚡ Harry Potter | 🧙 Wizard | Magical & mysterious |
| 🦄 Unicorn Rainbow | 🌈 Rainbow | Colourful & magical |
| 🦕 Dino World | 🦖 T-Rex | Prehistoric fun |
| 🦸 Superheroes | ⚡ Lightning | Heroic adventures |

---

## 📁 Project Structure

```
kids-star-motivator/
├── src/
│   ├── pages/
│   │   ├── Login.jsx         ← Google sign-in page
│   │   ├── Dashboard.jsx     ← Child cards overview
│   │   ├── ChildProfile.jsx  ← Add/edit child
│   │   ├── DailyTracker.jsx  ← Daily star/heart entry
│   │   ├── CalendarView.jsx  ← Monthly calendar + backfill
│   │   ├── ScratchCard.jsx   ← Month-end scratch & reveal
│   │   └── Settings.jsx      ← Config: gifts, targets, limits
│   ├── contexts/
│   │   ├── AuthContext.jsx   ← Google auth state
│   │   └── DataContext.jsx   ← Firestore CRUD
│   ├── utils/
│   │   ├── themes.js         ← All 8 themes + characters
│   │   ├── scoring.js        ← Points & tier calculations
│   │   └── rewards.js        ← Default gifts & targets
│   ├── firebase.js           ← Firebase initialisation
│   └── index.css             ← Global styles & animations
├── .env                      ← Your Firebase keys (create from .env.example)
├── netlify.toml              ← Netlify deployment config
└── vercel.json               ← Vercel deployment config
```

---

## 🛠️ Customisation Tips

- **Add more themes**: Edit `src/utils/themes.js` — copy an existing theme object and change colours/emojis
- **Change point values**: Edit `src/utils/scoring.js` constants at the top
- **Add more gift/target options**: Go to ⚙️ Settings inside the app — fully editable!
- **Change app name**: Edit `index.html` title and the header in `Dashboard.jsx`

---

Built with ❤️ using React + Firebase + Framer Motion
