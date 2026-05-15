# Performance Optimization Guide

## Image Optimization

### Current Setup
Images should be:
- **Hero section**: < 300KB (WebP format)
- **Other sections**: < 150KB (WebP format)
- Use `loading="lazy"` for images below the fold

### Tools for Image Optimization

1. **Squoosh** (Web-based)
   - https://squoosh.app
   - Drop image → Select WebP format → Download
   - Reduces PNG/JPG to WebP by 25-80%

2. **ImageOptim** (Mac)
   - Drag and drop images
   - Automatically optimizes

3. **FileOptimizer** (Windows)
   - Right-click image → Optimize

### Steps to Optimize Images

1. Convert PNG/JPG to WebP format
2. Compress to target file size
3. Place in `public/` folder
4. Reference in components with `loading="lazy"`

```jsx
// Example
<img 
  src="/images/project.webp" 
  alt="Project" 
  loading="lazy"
  width={400}
  height={300}
/>
```

## Code Optimization

### Already Implemented ✅
- CSS minification via Tailwind CSS
- JavaScript tree-shaking via Vite
- Component lazy loading ready
- Efficient animations with transform & opacity only

### Additional Optimization Tips

1. **Code Splitting** (if adding more pages)
   ```jsx
   import { lazy, Suspense } from 'react'
   
   const About = lazy(() => import('./sections/About'))
   
   // Use with Suspense
   <Suspense fallback={<Loading />}>
     <About />
   </Suspense>
   ```

2. **Image Optimization Component** (optional)
   ```jsx
   <picture>
     <source srcSet="/image.webp" type="image/webp" />
     <source srcSet="/image.jpg" type="image/jpeg" />
     <img src="/image.jpg" alt="Description" loading="lazy" />
   </picture>
   ```

## Font Optimization

### Current Setup
- Google Fonts with `display=swap` for fast text rendering
- Weights optimized to only needed variants
- Preconnect for faster font loading

Already optimized in `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
```

## Animation Performance

### Current Best Practices ✅
- Using `transform` and `opacity` for animations (GPU accelerated)
- No animations on `width`, `height`, `margin`, `padding`
- Respecting `prefers-reduced-motion` setting
- Framer Motion optimized for performance

## Bundle Size

### Check Current Size
```bash
npm run build
# Check dist/ folder size
```

### Reduce Bundle
- Remove unused dependencies
- Tree-shake unused code
- Compress images further

## Lighthouse Audit

### How to Run
1. Deploy site (or run locally)
2. Open in Chrome
3. Press F12 (DevTools)
4. Go to Lighthouse tab
5. Click "Analyze page load"
6. Wait for results

### Target Scores
- Performance: 80+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 85+

### Common Issues & Fixes

**Low Performance**
- [ ] Compress images more
- [ ] Enable lazy loading
- [ ] Check for large dependencies
- [ ] Defer non-critical JavaScript

**Low Accessibility**
- [ ] Increase text contrast
- [ ] Add alt text to all images
- [ ] Use semantic HTML
- [ ] Add ARIA labels

**Low Best Practices**
- [ ] Update outdated dependencies
- [ ] Fix console errors
- [ ] Use HTTPS (Vercel does this automatically)

**Low SEO**
- [ ] Add meta description
- [ ] Use proper heading hierarchy
- [ ] Add structured data
- [ ] Ensure mobile-friendly

## Monitoring Performance

### Vercel Analytics
- Dashboard shows real user metrics
- Monitor Core Web Vitals
- Track performance over time

### Local Testing
```bash
npm run build
npm run preview
# Open http://localhost:4173
# Run Lighthouse audit
```

## Web Vitals

Target metrics:
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

All handled by current setup ✅

## Final Checklist

Before declaring optimization complete:
- [ ] All images < 300KB (hero) and < 150KB (others)
- [ ] Images in WebP format
- [ ] Lazy loading on below-fold images
- [ ] Lighthouse scores meet targets
- [ ] No console errors or warnings
- [ ] Page loads in < 3 seconds
- [ ] Mobile performance optimal
- [ ] Animations are smooth (60 FPS)
