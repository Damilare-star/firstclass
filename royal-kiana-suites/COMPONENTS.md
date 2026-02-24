# 📦 Component Documentation

## Component Architecture

All components are functional React components using hooks.

## Components Overview

### 🧭 Navbar.jsx
**Location:** `src/components/Navbar.jsx`

**Features:**
- Sticky positioning with backdrop blur
- Responsive hamburger menu for mobile
- Smooth scroll navigation
- Profile icon
- Primary CTA button

**Props:** None (standalone component)

**Styling:**
- Glass morphism effect
- Hover transitions
- Mobile-first responsive

---

### 🎯 Hero.jsx
**Location:** `src/components/Hero.jsx`

**Features:**
- Full-screen height section
- Background image with gradient overlay
- Large typography
- Dual CTA buttons
- Scroll indicator animation

**Props:** None

**Customization:**
- Change background image URL
- Modify headline text
- Update button actions

---

### 📊 Stats.jsx
**Location:** `src/components/Stats.jsx`

**Features:**
- 4-column grid (responsive)
- Icon + number + label format
- Hover animations
- Card elevation effects

**Props:** None

**Data Structure:**
```javascript
{
  icon: JSX.Element,
  number: string,
  label: string
}
```

---

### 💎 Offers.jsx
**Location:** `src/components/Offers.jsx`

**Features:**
- Responsive grid layout
- Image hover zoom effect
- Price display
- Add to cart button
- Card hover elevation

**Props:** None

**Data Structure:**
```javascript
{
  image: string (URL),
  title: string,
  description: string,
  price: string
}
```

**Customization:**
- Update offer images
- Modify pricing
- Change descriptions

---

### ⭐ Testimonials.jsx
**Location:** `src/components/Testimonials.jsx`

**Features:**
- 3-column responsive grid
- 5-star rating display
- Avatar images
- Quote styling
- Profile information

**Props:** None

**Data Structure:**
```javascript
{
  avatar: string (URL),
  name: string,
  title: string,
  rating: number (1-5),
  quote: string
}
```

---

### 👥 StaffPortal.jsx
**Location:** `src/components/StaffPortal.jsx`

**Features:**
- Dark background with blur effects
- Mock dashboard UI
- Feature list with checkmarks
- CTA button
- Decorative gradient circles

**Props:** None

**Sections:**
- Left: Content and features
- Right: Dashboard preview

---

### 📧 Footer.jsx
**Location:** `src/components/Footer.jsx`

**Features:**
- 4-column layout (responsive)
- Social media icons
- Newsletter subscription form
- Multiple link sections
- Contact information
- Copyright notice

**Props:** None

**Sections:**
1. Branding & Social
2. Services Links
3. Company Links
4. Newsletter Form

---

## 📄 Pages

### Home.jsx
**Location:** `src/pages/Home.jsx`

**Purpose:** Main landing page composition

**Components Used:**
- Hero
- Stats
- Offers
- Testimonials
- StaffPortal

**Layout:** Vertical stack of sections

---

## 🎨 Styling Guidelines

### Tailwind Classes Used

**Colors:**
- `text-primary` - Brand orange (#ec5b13)
- `bg-background-light` - Light background (#f8f6f6)
- `bg-background-dark` - Dark background (#221610)

**Spacing:**
- `py-24` - Large section padding
- `px-4 sm:px-6 lg:px-8` - Responsive horizontal padding
- `gap-8` - Grid gaps

**Effects:**
- `backdrop-blur-lg` - Glassmorphism
- `hover:scale-105` - Hover zoom
- `transition-all` - Smooth transitions
- `shadow-lg` - Elevation

### Responsive Breakpoints

```css
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Desktops */
xl: 1280px  /* Large screens */
```

---

## 🔧 Customization Guide

### Adding New Offers

Edit `src/components/Offers.jsx`:

```javascript
const offers = [
  {
    image: 'your-image-url',
    title: 'Your Suite Name',
    description: 'Your description',
    price: '₦XXX,XXX'
  },
  // Add more...
];
```

### Adding New Testimonials

Edit `src/components/Testimonials.jsx`:

```javascript
const testimonials = [
  {
    avatar: 'avatar-url',
    name: 'Guest Name',
    title: 'Guest Title',
    rating: 5,
    quote: 'Your testimonial text'
  },
  // Add more...
];
```

### Updating Stats

Edit `src/components/Stats.jsx`:

```javascript
const stats = [
  {
    icon: <svg>...</svg>,
    number: 'Your Number',
    label: 'Your Label'
  },
  // Add more...
];
```

---

## 🎯 Best Practices

1. **Keep components pure** - No side effects in render
2. **Use semantic HTML** - Proper tags for accessibility
3. **Maintain consistency** - Follow existing patterns
4. **Optimize images** - Use appropriate sizes
5. **Test responsiveness** - Check all breakpoints
6. **Keep it simple** - Don't over-complicate

---

## 🚀 Performance Tips

- Images are loaded from CDN (Unsplash)
- Components are lightweight
- No unnecessary re-renders
- Efficient CSS with Tailwind
- Code splitting with Vite

---

## 📱 Accessibility

- Semantic HTML elements
- Alt text for images
- Keyboard navigation support
- Focus states on interactive elements
- ARIA labels where needed

---

**Need help? Check the main README.md for more information!**
