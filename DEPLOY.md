# Deploy AirBridge MVP to GitHub + Vercel

## Quick path (script)

**1. Accept the Xcode license (one-time, if you haven’t):**

```bash
sudo xcodebuild -license
```

**2. From the project folder, run:**

```bash
cd /Users/test/Desktop/airbridge-mvp
./push-to-github.sh
```

If you’re logged in with GitHub CLI (`gh auth login`), this will create the repo and push. Otherwise it will print the exact commands to run.

**3. Deploy:** Go to [vercel.com/new](https://vercel.com/new), import `airbridge-mvp`, and click Deploy.

---

## Manual steps

## 1. Fix Git on your Mac (one-time)

If you see an error about the Xcode license when running `git`:

```bash
sudo xcodebuild -license
```

Accept the license, then continue.

---

## 2. Create the GitHub repo and push

Run these in your terminal from the project folder:

```bash
cd /Users/test/Desktop/airbridge-mvp

# Initialize git and commit
git init
git add .
git commit -m "AirBridge MVP: Unified Precision Departure Engine"

# Create repo on GitHub (requires GitHub CLI: brew install gh && gh auth login)
gh repo create airbridge-mvp --public --source=. --remote=origin --push
```

**If you don’t use GitHub CLI**, create the repo in the browser first:

1. Go to [github.com/new](https://github.com/new).
2. Repository name: `airbridge-mvp` (or any name you like).
3. Choose **Public**, leave “Add a README” **unchecked**.
4. Click **Create repository**.

Then run (replace `YOUR_USERNAME` with your GitHub username):

```bash
cd /Users/test/Desktop/airbridge-mvp
git init
git add .
git commit -m "AirBridge MVP: Unified Precision Departure Engine"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/airbridge-mvp.git
git push -u origin main
```

---

## 3. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (with GitHub).
2. Click **Add New…** → **Project**.
3. Import the `airbridge-mvp` repo (or the repo you created).
4. Leave defaults:
   - **Framework Preset:** Vite  
   - **Build Command:** `npm run build`  
   - **Output Directory:** `dist`
5. Click **Deploy**.

Vercel will build and host the app and give you a URL (e.g. `airbridge-mvp.vercel.app`).
