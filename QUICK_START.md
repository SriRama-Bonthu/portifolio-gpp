# Quick Start Guide

Get your portfolio running in 5 minutes!

## Prerequisites

- Node.js v16 or higher ([Download](https://nodejs.org/))
- Git ([Download](https://git-scm.com/))

## 🚀 Setup (Local Development)

### 1. Navigate to Project
```bash
cd d:\Portifolio-GPP
```

### 2. Install Dependencies
```bash
npm install
```
This downloads all required packages (~2 minutes).

### 3. Start Development Server
```bash
npm run dev
```

**Output should show:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Browser should open automatically to `http://localhost:5173`

### 4. Make Changes
- Edit files in `src/`
- Browser automatically refreshes
- No build step needed!

## 📝 Customization Quick Steps

1. Update `src/sections/Hero.jsx` with your name and tagline
2. Update `src/sections/About.jsx` with your bio
3. Update `src/sections/Skills.jsx` with your skills
4. Update `src/sections/Projects.jsx` with your projects
5. Update `src/sections/Contact.jsx` with your contact info
6. Update `src/components/Navigation.jsx` with your brand name

See **CUSTOMIZATION_GUIDE.md** for detailed instructions.

## 🛠️ Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 🌍 Deploy to Vercel (5 Minutes)

### Step 1: Commit to Git
```bash
git init
git add .
git commit -m "Initial commit: Personal portfolio"
```

### Step 2: Create GitHub Repository
1. Go to https://github.com/new
2. Create public repository named "portfolio"
3. Follow displayed instructions to push code

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 3: Deploy to Vercel
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your "portfolio" repository
4. Click "Deploy"
5. Wait 2-3 minutes
6. Your site is LIVE! 🎉

**Your URL:** `https://portfolio-XXXXX.vercel.app`

## ✅ Verification Checklist

After deployment, verify:
- [ ] Site loads without errors
- [ ] Navigation links work
- [ ] All sections visible
- [ ] Animations are smooth
- [ ] Works on mobile phone
- [ ] No console errors (F12)

## 📱 Testing on Mobile

### Local Testing
```bash
# Get your IP address
ipconfig getifaddr en0  # Mac
ipconfig                # Windows

# Access from phone on same WiFi
http://YOUR_IP:5173
```

### Production Testing
- Visit your Vercel URL from phone
- Test all interactions
- Check animations are smooth

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 3000
```

### Dependencies Error
```bash
# Clear and reinstall
rm -rf node_modules
npm install
```

### Git Error
```bash
# Check git is installed
git --version

# Configure if needed
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## 📚 Next Steps

1. **Customize** - See CUSTOMIZATION_GUIDE.md
2. **Optimize Images** - See PERFORMANCE_GUIDE.md
3. **Run Lighthouse** - Verify performance scores
4. **Update README** - Add your live URL
5. **Share** - Show off your portfolio!

## 💡 Tips

- **Keep It Simple** - Don't over-complicate at first
- **Test Often** - Preview changes frequently
- **Commit Regularly** - Save progress to Git
- **Mobile First** - Always test on mobile
- **Update Content** - Add new projects as you build them

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite Docs](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)

## ❓ Need Help?

1. Check **CUSTOMIZATION_GUIDE.md** for personalization help
2. Check **DEPLOYMENT_GUIDE.md** for deployment help
3. Check **PERFORMANCE_GUIDE.md** for optimization help
4. See console errors: Press F12 in browser
5. Check build errors: Run `npm run build`

---

**That's it! Your portfolio is ready.** 🚀

Start with `npm run dev` and begin customizing!
