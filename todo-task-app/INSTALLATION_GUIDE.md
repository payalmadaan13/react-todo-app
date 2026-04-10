# 🔧 Installation & Troubleshooting Guide

## ⚡ Quick Setup (Recommended)

### 1. Navigate to Project
```bash
cd c:\Users\madaap\Desktop\mid project\todo-task-app
```

### 2. Install Dependencies
```bash
npm install
```

**This may take 2-5 minutes depending on your internet connection.**

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open in Browser
Look for the local URL in the terminal (usually `http://localhost:5173`)

---

## 🐛 Common Issues & Solutions

### Issue 1: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org
- Download LTS version
- Run installer
- Restart terminal after installation

### Issue 2: npm install hangs or takes too long
**Solution:** Try these in order:

**Option A - Clear npm cache:**
```bash
npm cache clean --force
npm install
```

**Option B - Use npm ci (if package-lock.json exists):**
```bash
npm ci
```

**Option C - Offline installation (use cached packages):**
```bash
npm install --prefer-offline
```

### Issue 3: ECONNRESET or network errors during install
**Solution:** Retry installation:
```bash
npm install --verbose
```

The verbose flag shows what it's downloading and helps identify where it fails.

### Issue 4: Port 5173 already in use
**Solution:** Run dev server on different port:
```bash
npm run dev -- --port 3000
```

### Issue 5: "vite: command not found"
**Solution:** Dependencies weren't installed properly
```bash
npm install
npm run dev
```

### Issue 6: React/module errors in browser
**Solution:** Clear build cache and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## ✅ Verify Installation

After `npm install`, check that these were installed:

```bash
npm list react
npm list vite
npm list react-dom
```

You should see version numbers for each.

---

## 🌐 Using Corporate/Proxy Network?

If behind a corporate firewall, configure npm:

```bash
npm config set registry https://registry.npmjs.org/
npm config set https-strict-ssl false
npm install
```

**Note:** This is less secure - use cautiously and only when necessary.

---

## 📊 System Requirements

- **Node.js:** v16.0 or higher
- **npm:** v7.0 or higher  
- **RAM:** 512MB minimum
- **Disk Space:** 500MB for node_modules
- **Internet:** Required for first `npm install`

Check your versions:
```bash
node --version
npm --version
```

---

## 🚀 Alternative: Use yarn (if npm has issues)

If npm keeps failing, try yarn:

```bash
npm install -g yarn
yarn install
yarn dev
```

---

## 💾 Installation Checklist

After running `npm install`, verify:

- [ ] `node_modules/` folder exists
- [ ] `package-lock.json` file exists
- [ ] No error messages in terminal
- [ ] `npm run dev` starts without errors
- [ ] Browser opens to `http://localhost:5173`
- [ ] App displays with title and tasks

If all boxes are checked, you're ready to use the app! ✅

---

## 🎯 Next Steps After Installation

1. **Start the server:** `npm run dev`
2. **Open browser:** http://localhost:5173
3. **Add a task:** Type in the input field
4. **Click "+ Add Task"** or press Enter
5. **Mark complete:** Click the checkbox
6. **Delete task:** Click the trash icon (🗑️)
7. **Watch stats:** See Total/Completed/Pending update

---

## 📞 Still Having Issues?

### Check logs:
```bash
npm run dev --verbose
```

### Reinstall from scratch:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm run dev
```

### Check Node.js installation:
```bash
which node    # (on Mac/Linux)
where node    # (on Windows)
```

### Test with simpler project (to verify Node.js works):
```bash
npx create-react-app test-app
cd test-app
npm start
```

If the test app works, your Node.js is configured correctly.

---

## 📚 Build for Production

Once everything is working:

```bash
npm run build
```

This creates optimized files in the `dist/` folder ready to deploy.

---

## 🎉 Success!

Once you see the app loading in your browser with:
- ✅ Purple gradient background
- ✅ "Daily Task Manager" header
- ✅ Statistics cards
- ✅ Input form

**Congratulations! Your React Todo App is running!** 🚀

---

*Need help? Check the PROJECT_GUIDE.md or QUICKSTART.md files in the same folder.*
