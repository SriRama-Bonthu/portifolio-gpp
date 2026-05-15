# Customization Guide

This guide helps you personalize the portfolio with your own information, photos, and style.

## 🎨 Quick Personalization (Start Here)

### 1. Update Your Information

Edit the following files to add your personal information:

#### **src/sections/Hero.jsx**
```javascript
// Change this line:
"Building beautiful, performant web experiences"
// To your tagline

// Change this line:
"Full-stack developer specializing in React, animations, and responsive design"
// To your description
```

#### **src/sections/About.jsx**
```javascript
// Update the bio paragraphs to your story
// Replace the emoji (👨‍💻) with your preferred emoji
// Update stats: Projects count, Years, etc.
```

#### **src/sections/Skills.jsx**
```javascript
// Replace with YOUR actual skills
const skillCategories = [
  {
    category: 'Frontend',
    skills: ['React', 'Vue', 'TypeScript'], // Your skills
  },
  // ... more categories
]

// Update proficiency bars
{ name: 'React & JavaScript', level: 95 } // Your actual level
```

#### **src/sections/Projects.jsx**
```javascript
// Replace the 6 example projects with YOUR projects
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'What this project does',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/YOUR_USERNAME/your-project',
    demo: 'https://your-project-demo.com',
    image: '🎨', // Pick an emoji
  },
  // ... add more of your projects
]
```

#### **src/sections/Contact.jsx**
```javascript
// Update email
{ icon: Mail, label: 'Email', value: 'your@email.com', href: 'mailto:your@email.com' },

// Update GitHub
{ icon: Github, label: 'GitHub', value: 'github.com/your-username', href: 'https://github.com/your-username' },

// Update LinkedIn
{ icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/your-username', href: 'https://linkedin.com/in/your-username' },
```

#### **src/components/Navigation.jsx**
```javascript
// Change portfolio name/logo
<a href="#" className="text-2xl font-bold ...">
  Your Name / Your Brand
</a>
```

#### **README.md**
```markdown
# [Your Name]'s Portfolio

Update:
- Author name
- Your description
- Your tech stack
- Your GitHub username (for links)
- Your LinkedIn username
```

### 2. Customize Colors

Edit **tailwind.config.js**:
```javascript
theme: {
  extend: {
    colors: {
      'primary': '#6366f1',    // Change from indigo
      'secondary': '#8b5cf6',  // Change from purple
      'accent': '#ec4899',     // Change from pink
    },
  },
},
```

**Popular Color Combinations:**
- Blue + Purple: `#3b82f6` + `#a855f7`
- Green + Teal: `#10b981` + `#06b6d4`
- Red + Orange: `#ef4444` + `#f97316`
- Pink + Rose: `#ec4899` + `#f43f5e`

### 3. Customize Fonts

Edit **tailwind.config.js**:
```javascript
fontFamily: {
  'display': ['Your Font', 'system-ui', 'sans-serif'],
  'body': ['Your Font', 'system-ui', 'sans-serif'],
}
```

Edit **index.html** Google Fonts import:
```html
<!-- Old -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />

<!-- New - Replace with your fonts -->
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@600;700;800&display=swap" rel="stylesheet" />
```

**Google Fonts to Consider:**
- Display: Playfair Display, Abril Fatface, Bebas Neue
- Body: Outfit, Work Sans, Roboto Flex

### 4. Add Your Photos

1. **Prepare Images**
   - Convert to WebP format (use squoosh.app)
   - Hero: < 300KB
   - Others: < 150KB

2. **Place in `public/` folder**
   ```
   public/
   ├── hero-bg.webp
   ├── profile.webp
   ├── project-1.webp
   └── ...
   ```

3. **Reference in Components**
   ```jsx
   <img src="/hero-bg.webp" alt="Hero" loading="lazy" />
   ```

Currently using emojis for profile (👨‍💻) and projects. Replace with actual images as shown above.

### 5. Update Navigation Links

Edit **src/components/Navigation.jsx**:
```javascript
const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
  // Add more sections if needed
]
```

## 🔧 Advanced Customization

### Add New Sections

1. **Create a new section component**
   ```jsx
   // src/sections/NewSection.jsx
   import { motion } from 'framer-motion'
   
   export default function NewSection() {
     return (
       <section id="new-section" className="py-20 px-4">
         {/* Your content */}
       </section>
     )
   }
   ```

2. **Import in App.jsx**
   ```jsx
   import NewSection from './sections/NewSection'
   
   function App() {
     return (
       <div>
         {/* ... existing sections */}
         <NewSection />
         {/* ... */}
       </div>
     )
   }
   ```

3. **Add to Navigation**
   ```javascript
   const navLinks = [
     // ... existing links
     { label: 'New', href: '#new-section' },
   ]
   ```

### Change Animations

Edit components to modify animation timing:
```javascript
// Reduce animation duration
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.4 }} // Was 0.8

// Change animation type
whileHover={{ scale: 1.1 }} // Instead of 1.05
```

### Modify Responsive Breakpoints

Edit **tailwind.config.js**:
```javascript
// Add custom breakpoints
screens: {
  'sm': '375px',   // Mobile
  'md': '768px',   // Tablet
  'lg': '1280px',  // Desktop
  'xl': '1920px',  // Large desktop
}
```

### Add Dark Mode

1. **Enable in tailwind.config.js**
   ```javascript
   darkMode: 'class',
   ```

2. **Add toggle in Navigation**
   ```jsx
   const [isDark, setIsDark] = useState(false)
   
   <button onClick={() => setIsDark(!isDark)}>
     {isDark ? '☀️' : '🌙'}
   </button>
   ```

3. **Use dark classes**
   ```jsx
   <div className="bg-white dark:bg-gray-900">
   ```

## 📝 Workflow

1. **Make one change**
2. **Save file**
3. **Check browser** (auto-refreshes via `npm run dev`)
4. **Commit to Git** when satisfied
   ```bash
   git add .
   git commit -m "Update personal info"
   ```

## 🎯 Personalization Checklist

Before deployment, personalize:
- [ ] Your name and title in all sections
- [ ] Your bio and background story
- [ ] Your actual skills and proficiency levels
- [ ] At least 3 of your real projects
- [ ] Your GitHub username
- [ ] Your LinkedIn profile
- [ ] Your email address
- [ ] Colors matching your brand
- [ ] Fonts that match your style
- [ ] Social media links
- [ ] Navigation brand name/logo

## 💡 Tips for Great Customization

1. **Keep it Professional** - Fonts and colors should be readable
2. **Stay Consistent** - Use the same color scheme throughout
3. **Show Personality** - Let your style shine through
4. **Be Honest** - Only list skills/projects you've actually done
5. **Update Regularly** - Add new projects as you complete them
6. **Test on Mobile** - Verify everything looks good on phones

## ❓ Troubleshooting Customization

**Changes not showing?**
- Clear browser cache (Ctrl+Shift+R)
- Restart dev server (`npm run dev`)

**Colors look wrong?**
- Make sure hex code is correct (#RRGGBB)
- Check color contrast for accessibility

**Fonts not loading?**
- Verify Google Fonts import in index.html
- Check font-family names match exactly

**Layout broken?**
- Don't remove Tailwind classes
- Test at multiple screen sizes
- Check DevTools for errors

---

Happy customizing! 🎨
