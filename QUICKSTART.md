# 🚀 QUICK START - Deploy to Netlify

## ⚡ Fastest Method (5 Minutes)

### **Option 1: Drag & Drop** (NO Git/GitHub needed!)

1. **Go to Netlify**: https://app.netlify.com
   - Sign up (free) or log in

2. **Drag Your Folder**:
   - Open File Explorer: `C:\Users\HomePC\Documents\Val`
   - Drag the ENTIRE `Val` folder to Netlify's drop zone
   - (Look for: "Drag and drop your site output folder here")

3. **Wait 30 seconds** ⏱️

4. **Get Your URL**: `https://random-name.netlify.app`

5. **Customize URL** (optional):
   - Site settings → Change site name
   - Example: `my-valentine-2026`
   - New URL: `https://my-valentine-2026.netlify.app`

6. **Share with your special someone!** 💖

---

## 🔄 Alternative: GitHub Method (For Auto-Updates)

### Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `valentine-day-app`
3. **Make it PRIVATE** 🔒 (to protect your photos)
4. Click "Create repository"
5. **KEEP THIS PAGE OPEN**

### Step 2: Run Deployment Script

1. Open File Explorer: `C:\Users\HomePC\Documents\Val`
2. Double-click `deploy.bat`
3. Choose option `1` (Initialize Git Repository)
4. Follow the instructions

### Step 3: Connect to GitHub

Copy these commands from GitHub and run in PowerShell:

```powershell
cd C:\Users\HomePC\Documents\Val
git remote add origin https://github.com/YOUR-USERNAME/valentine-day-app.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Netlify

1. Go to: https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub"
4. Select `valentine-day-app`
5. Click "Deploy site"
6. **Done!** 🎉

---

## 📝 Quick Reference

### Your Files:
- ✅ `index.html` - Main app
- ✅ `style.css` - Styling
- ✅ `script.js` - Interactivity
- ✅ `val/` - Your photos & videos
- ✅ `netlify.toml` - Netlify config
- ✅ `deploy.bat` - Deployment helper
- ✅ `DEPLOYMENT.md` - Full guide
- ✅ `README.md` - App documentation

### Useful Links:
- **Netlify Dashboard**: https://app.netlify.com
- **GitHub**: https://github.com
- **Full Guide**: Open `DEPLOYMENT.md`

---

## 🆘 Need Help?

### Photos not showing?
- Make sure the `val` folder uploaded
- Check all files are in the right place

### Want to update the site?
- **Drag & Drop**: Just drag the folder again
- **GitHub**: Run `deploy.bat` → option 2 → option 3

### Want to change the URL?
- Netlify dashboard → Site settings → Change site name

---

## 💡 Pro Tip

**Test locally first!**
1. Open `index.html` in your browser
2. Make sure everything works
3. Then deploy!

---

**You're ready to deploy! Choose your method and go! 🚀💖**
