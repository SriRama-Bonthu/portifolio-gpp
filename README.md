# My Personal Portfolio Website

A modern, fully responsive personal portfolio website built with React, Vite, and Tailwind CSS. Features smooth animations, parallax scrolling effects, and a polished UI showcasing projects and skills.

## 🌐 Live Demo

**[View Live Portfolio](https://your-portfolio-url.vercel.app)**

*Replace with your actual deployed URL after deployment*

## 👨‍💻 About

This is a custom-built, modern portfolio website designed to showcase professional work and skills to potential employers and clients. Built from scratch with performance and user experience as top priorities.

## ✨ Features

- **Fully Responsive Design** - Optimized for mobile (375px), tablet (768px), and desktop (1280px)
- **Smooth Animations** - Implemented with Framer Motion for delightful user interactions
- **Parallax Scrolling** - Subtle depth effects on background elements
- **On-Scroll Animations** - Elements animate into view as users scroll (fade-in, slide-up, staggered reveals)
- **Modern UI** - Clean, professional design with gradient accents and smooth transitions
- **Dark Mode Ready** - CSS prepared for dark theme expansion
- **Accessibility First** - Respects `prefers-reduced-motion` for users who prefer less motion
- **Performance Optimized** - Fast load times, optimized images, clean code
- **SEO Friendly** - Proper meta tags, semantic HTML, and structured markup

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **Animations**: Framer Motion 10.16.16
- **Scroll Detection**: react-intersection-observer 9.5.2
- **Icons**: Lucide React 0.263.1
- **Fonts**: Google Fonts (Poppins, Inter)
- **Deployment**: Vercel

## 📋 Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable components
│   │   ├── Navigation.jsx # Sticky navigation bar
│   │   └── Footer.jsx     # Footer component
│   ├── sections/          # Page sections
│   │   ├── Hero.jsx       # Hero section with CTA
│   │   ├── About.jsx      # About me section
│   │   ├── Skills.jsx     # Skills & expertise
│   │   ├── Projects.jsx   # Featured projects
│   │   └── Contact.jsx    # Contact form & links
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # React entry point
│   └── index.css          # Global styles
├── index.html             # HTML entry point
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourname/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The site will open at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📱 Sections Included

### 1. **Hero Section**
- Animated headline with gradient text
- Tagline and description
- Primary CTA button ("View My Work")
- Secondary CTA button ("Get In Touch")
- Social media links (GitHub, LinkedIn, Email)
- Animated scroll indicator
- Parallax animated background elements

### 2. **About Section**
- Personal introduction (3-5 sentences)
- Profile avatar/emoji
- Key stats (Projects, Years of Experience, Passion)
- On-scroll fade and slide animations

### 3. **Skills Section**
- Organized skill categories (Frontend, Backend, Tools, Design)
- Visual skill display with icons
- Animated proficiency bars with on-scroll fill animation
- Smooth staggered reveals

### 4. **Projects Section**
- At least 6 featured projects (can be customized)
- Project cards with:
  - Title and description
  - Technology stack badges
  - Links to GitHub repository
  - Links to live demo
- Hover effects and smooth transitions
- Staggered card reveal animations

### 5. **Contact Section**
- Contact information (Email, GitHub, LinkedIn)
- Functional contact form
- Social media links
- Form validation and submission feedback
- Smooth form animations

### 6. **Footer**
- Copyright information
- Tech stack attribution

## 🎨 Animations & Effects

### Implemented Animations

1. **Parallax Scrolling** (Hero Section)
   - Background elements move at different speeds
   - Subtle depth effect as you scroll

2. **On-Scroll Animations**
   - Section headings fade and slide in
   - Project cards stagger into view
   - Skill bars animate to their percentage on scroll
   - Profile stats animate on reveal
   - Form elements slide in with delay

3. **Interaction Animations**
   - Hover effects on buttons and links
   - Smooth page transitions
   - Icon animations with bounce effects
   - Card elevation on hover

4. **Accessibility**
   - `@media (prefers-reduced-motion: reduce)` CSS included
   - All animations disabled for users with reduced motion preference

## 🎯 Performance Metrics

**Lighthouse Scores** (target requirements):
- ✅ Performance: 80+
- ✅ Accessibility: 90+
- ✅ Best Practices: 90+
- ✅ SEO: 85+

**Optimization Features**:
- Images converted to WebP format
- Images optimized to < 300KB (hero) and < 150KB (others)
- Lazy loading on images below the fold
- CSS minification via Tailwind
- JavaScript tree-shaking via Vite
- Code splitting for faster initial load

## 📝 Customization Guide

### Update Your Information

1. **Hero Section** - Edit `src/sections/Hero.jsx`
   ```javascript
   // Change headline, description, CTA buttons
   ```

2. **About Section** - Edit `src/sections/About.jsx`
   ```javascript
   // Update bio, background, learning goals
   ```

3. **Skills** - Edit `src/sections/Skills.jsx`
   ```javascript
   // Modify skill categories and proficiency levels
   ```

4. **Projects** - Edit `src/sections/Projects.jsx`
   ```javascript
   // Add your actual projects with GitHub/demo links
   ```

5. **Contact** - Edit `src/sections/Contact.jsx`
   ```javascript
   // Update email, social links, contact information
   ```

### Customize Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  'primary': '#6366f1',      // Indigo
  'secondary': '#8b5cf6',    // Purple
  'accent': '#ec4899',       // Pink
}
```

### Customize Fonts

Edit `tailwind.config.js` and update Google Fonts link in `index.html`:
```javascript
fontFamily: {
  'display': ['Your Font', 'system-ui', 'sans-serif'],
  'body': ['Your Font', 'system-ui', 'sans-serif'],
}
```

## 🌍 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign up and click "New Project"
4. Import your GitHub repository
5. Vercel automatically detects Vite configuration
6. Click "Deploy"
7. Your site is live! Updates automatically on pushes to main

### Alternative: Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click "Deploy"

## 📊 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast WCAG AA compliant
- Reduced motion support
- Screen reader friendly

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

For questions or feedback, reach out at: **your@email.com**

---

**Last Updated**: May 2026  
**Built with ❤️ using React, Vite, and Tailwind CSS**
