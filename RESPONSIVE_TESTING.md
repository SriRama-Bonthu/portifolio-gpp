# Responsive Design Testing Guide

## Breakpoints

The portfolio is optimized for three main breakpoints:

### Mobile (375px)
- Small smartphones
- Hamburger menu navigation
- Single column layout
- Stacked cards
- Larger touch targets
- Optimized font sizes

### Tablet (768px)
- iPad and tablets
- Desktop nav visible
- 2-column layouts
- Medium-sized cards
- Balanced spacing

### Desktop (1280px)
- Large screens
- Full multi-column layouts
- Grid layouts (3 columns for projects)
- Maximum content width (max-w-6xl)
- Enhanced spacing

## Testing Checklist

### Mobile (375px)
- [ ] No horizontal scrollbars
- [ ] Text is readable and not cut off
- [ ] Navigation menu collapses into hamburger
- [ ] Buttons and links are easily tappable (minimum 44px height)
- [ ] Images scale correctly
- [ ] Form inputs are properly sized
- [ ] Hero section title doesn't overflow
- [ ] Skills section displays as single column
- [ ] Project cards stack vertically
- [ ] Contact section layout is readable
- [ ] Footer text is not cramped

### Tablet (768px)
- [ ] Navigation bar visible (not hamburger)
- [ ] Content displays in 2 columns where applicable
- [ ] Project grid shows 2 columns
- [ ] Skills show 2-4 columns
- [ ] Images maintain proper aspect ratio
- [ ] Form is properly sized
- [ ] No excessive whitespace

### Desktop (1280px)
- [ ] Full-width layout working properly
- [ ] Project grid shows 3 columns
- [ ] Skills display in 4 columns
- [ ] Maximum width constraint applied (6xl)
- [ ] Spacing and padding is optimal
- [ ] Animations are smooth and performant
- [ ] All content visible without scrolling on hero

## Browser DevTools Testing

1. **Chrome DevTools**
   - Press F12
   - Click device toolbar icon (Ctrl+Shift+M)
   - Select responsive design mode
   - Test at 375px, 768px, 1280px

2. **Firefox DevTools**
   - Press F12
   - Click responsive design mode (Ctrl+Shift+M)
   - Set custom widths for testing

3. **Real Device Testing**
   - Test on actual mobile phone
   - Test on tablet
   - Test on desktop at different screen sizes

## Common Issues to Check

- Horizontal scrollbars appearing at any width
- Text overflow or being cut off
- Images distorted or not scaling
- Navigation menu not working properly
- Buttons/links not clickable on mobile
- Form inputs too small to interact with
- Excessive whitespace or spacing issues
- Animations causing jank/stuttering
