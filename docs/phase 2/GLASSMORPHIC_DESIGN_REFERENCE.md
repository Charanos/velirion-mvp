# 🎨 Glassmorphic Design System Reference

**Purpose**: Visual design specifications for Velirion Testing Hub  
**Style**: Modern Glassmorphism with Purple/Indigo/Fuchsia theme  
**Inspiration**: Apple's iOS design language, Frosted glass aesthetics

---

## 🎯 Design Philosophy

### Core Principles

1. **Transparency & Depth**: Layered glass effects create visual hierarchy
2. **Subtle Elegance**: Soft colors and blur effects instead of harsh gradients
3. **Modern Minimalism**: Clean, uncluttered interfaces
4. **Interactive Feedback**: Smooth transitions and hover states
5. **Accessibility**: Maintain readability with proper contrast

---

## 🎨 Color Palette

### Primary Colors

```css
/* Purple Spectrum */
--purple-900: #4c1d95; /* Deep purple for shadows */
--purple-500: #a855f7; /* Primary purple for accents */
--purple-400: #c084fc; /* Light purple for borders */

/* Indigo Spectrum */
--indigo-950: #1e1b4b; /* Deep indigo backgrounds */
--indigo-500: #6366f1; /* Primary indigo */
--indigo-400: #818cf8; /* Light indigo borders */

/* Fuchsia Spectrum */
--fuchsia-900: #701a75; /* Deep fuchsia shadows */
--fuchsia-500: #d946ef; /* Primary fuchsia */
--fuchsia-400: #e879f9; /* Light fuchsia borders */
```

### Neutral Colors

```css
/* Glass Base Colors */
--white-5: rgba(255, 255, 255, 0.05); /* Subtle glass */
--white-10: rgba(255, 255, 255, 0.1); /* Light glass */
--white-20: rgba(255, 255, 255, 0.2); /* Medium glass */

/* Text Colors */
--text-primary: rgba(255, 255, 255, 1); /* Full white */
--text-secondary: rgba(255, 255, 255, 0.7); /* 70% white */
--text-tertiary: rgba(255, 255, 255, 0.5); /* 50% white */
```

### Semantic Colors

```css
/* Success */
--emerald-300: #6ee7b7; /* Success messages */

/* Warning */
--amber-300: #fcd34d; /* Warning messages */

/* Error */
--rose-400: #fb7185; /* Error messages */
```

---

## 🪟 Glass Card Variants

### Base Glass Card

**Use**: Default cards, secondary content

```tsx
<Card className="backdrop-blur-xl bg-white/5 border border-white/10 shadow-xl shadow-black/20">
```

**CSS Equivalent**:

```css
.glass-card {
  backdrop-filter: blur(24px);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
}
```

**Visual Effect**:

- Frosted glass appearance
- Subtle transparency
- Soft shadow for depth
- Minimal border for definition

---

### Purple Glass Card

**Use**: Primary action cards, important content

```tsx
<Card className="backdrop-blur-xl bg-purple-500/10 border border-purple-400/20 shadow-xl shadow-purple-900/30">
```

**CSS Equivalent**:

```css
.glass-card-purple {
  backdrop-filter: blur(24px);
  background: rgba(168, 85, 247, 0.1);
  border: 1px solid rgba(192, 132, 252, 0.2);
  box-shadow: 0 20px 25px -5px rgba(76, 29, 149, 0.3);
}
```

**Visual Effect**:

- Purple-tinted glass
- Stronger presence than base card
- Purple glow shadow
- Used for main features

---

### Indigo Glass Card

**Use**: Secondary actions, info cards

```tsx
<Card className="backdrop-blur-xl bg-indigo-500/10 border border-indigo-400/20 shadow-xl shadow-indigo-900/30">
```

**CSS Equivalent**:

```css
.glass-card-indigo {
  backdrop-filter: blur(24px);
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(129, 140, 248, 0.2);
  box-shadow: 0 20px 25px -5px rgba(30, 27, 75, 0.3);
}
```

**Visual Effect**:

- Indigo-tinted glass
- Complementary to purple
- Used for supporting content

---

### Fuchsia Glass Card

**Use**: Accent cards, special features

```tsx
<Card className="backdrop-blur-xl bg-fuchsia-500/10 border border-fuchsia-400/20 shadow-xl shadow-fuchsia-900/30">
```

**CSS Equivalent**:

```css
.glass-card-fuchsia {
  backdrop-filter: blur(24px);
  background: rgba(217, 70, 239, 0.1);
  border: 1px solid rgba(232, 121, 249, 0.2);
  box-shadow: 0 20px 25px -5px rgba(112, 26, 117, 0.3);
}
```

**Visual Effect**:

- Fuchsia-tinted glass
- High contrast accent
- Used sparingly for emphasis

---

## 🎭 Interactive States

### Hover State

**Effect**: Increase opacity and glow

```tsx
<Card className="glass-card glass-hover">
```

**CSS**:

```css
.glass-hover {
  transition: all 0.3s ease;
}

.glass-hover:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: 0 25px 50px -12px rgba(168, 85, 247, 0.2);
  transform: translateY(-2px);
}
```

**Visual Effect**:

- Subtle lift animation
- Increased glow
- Enhanced border visibility
- Smooth transition

---

### Active/Pressed State

```css
.glass-card:active {
  transform: translateY(0);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
}
```

---

### Focus State

```css
.glass-card:focus-visible {
  outline: 2px solid rgba(168, 85, 247, 0.5);
  outline-offset: 2px;
}
```

---

## 🔘 Button Styles

### Primary Glass Button

**Use**: Main actions (Submit, Connect, Stake)

```tsx
<Button className="backdrop-blur-md bg-purple-500/20 border border-purple-400/30 hover:bg-purple-500/30 cursor-pointer">
```

**CSS**:

```css
.btn-glass-primary {
  backdrop-filter: blur(12px);
  background: rgba(168, 85, 247, 0.2);
  border: 1px solid rgba(192, 132, 252, 0.3);
  padding: 0.5rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: 600;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-glass-primary:hover {
  background: rgba(168, 85, 247, 0.3);
  box-shadow: 0 10px 15px -3px rgba(168, 85, 247, 0.3);
}
```

---

### Secondary Glass Button

**Use**: Secondary actions (Cancel, Back)

```tsx
<Button className="backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20 cursor-pointer">
```

**CSS**:

```css
.btn-glass {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-glass:hover {
  background: rgba(255, 255, 255, 0.2);
}
```

---

### Disabled State

```css
.btn-glass:disabled,
.btn-glass-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
```

---

## 📝 Typography System

### Font Families

```typescript
// Headings, Titles, Links, Buttons
font-family: 'Montserrat', sans-serif;
font-weight: 400 | 500 | 600 | 700;

// Body text, Descriptions, Paragraphs
font-family: 'Nunito', sans-serif;
font-weight: 400 | 500 | 600 | 700;

// Code, Addresses, Technical data
font-family: 'Geist Mono', monospace;
```

### Type Scale

```css
/* Page Titles */
.text-page-title {
  font-family: var(--font-montserrat);
  font-size: 2rem; /* 32px */
  font-weight: 700;
  line-height: 1.2;
}

/* Section Headings */
.text-section-heading {
  font-family: var(--font-montserrat);
  font-size: 1.5rem; /* 24px */
  font-weight: 600;
  line-height: 1.3;
}

/* Card Titles */
.text-card-title {
  font-family: var(--font-montserrat);
  font-size: 1.125rem; /* 18px */
  font-weight: 600;
  line-height: 1.4;
}

/* Body Text */
.text-body {
  font-family: var(--font-nunito);
  font-size: 1rem; /* 16px */
  font-weight: 400;
  line-height: 1.5;
}

/* Small Text */
.text-small {
  font-family: var(--font-nunito);
  font-size: 0.875rem; /* 14px */
  font-weight: 400;
  line-height: 1.5;
}

/* Tiny Text (Labels) */
.text-tiny {
  font-family: var(--font-nunito);
  font-size: 0.75rem; /* 12px */
  font-weight: 400;
  line-height: 1.5;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
```

### Text Colors

```css
/* Primary text on dark backgrounds */
color: rgba(255, 255, 255, 1);

/* Secondary text */
color: rgba(255, 255, 255, 0.7);

/* Tertiary text (labels, hints) */
color: rgba(255, 255, 255, 0.5);

/* Links */
color: rgba(192, 132, 252, 1); /* purple-400 */

/* Success text */
color: rgba(110, 231, 183, 1); /* emerald-300 */

/* Error text */
color: rgba(251, 113, 133, 1); /* rose-400 */
```

---

## 🎬 Animation & Transitions

### Standard Transitions

```css
/* Default transition for most elements */
transition: all 0.2s ease;

/* Longer transition for complex animations */
transition: all 0.3s ease;

/* Transform-only transition (better performance) */
transition: transform 0.2s ease, opacity 0.2s ease;
```

### Hover Animations

```css
/* Lift effect */
.hover-lift:hover {
  transform: translateY(-2px);
}

/* Scale effect */
.hover-scale:hover {
  transform: scale(1.02);
}

/* Glow effect */
.hover-glow:hover {
  box-shadow: 0 0 20px rgba(168, 85, 247, 0.5);
}
```

### Loading Animations

```css
/* Spinner */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* Pulse */
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

---

## 📐 Spacing & Layout

### Container Spacing

```css
/* Page padding */
padding: 1.5rem; /* 24px mobile */
padding: 2rem; /* 32px tablet */
padding: 3rem; /* 48px desktop */

/* Card padding */
padding: 1rem; /* 16px small cards */
padding: 1.5rem; /* 24px medium cards */
padding: 2rem; /* 32px large cards */

/* Section gaps */
gap: 1rem; /* 16px tight spacing */
gap: 1.5rem; /* 24px normal spacing */
gap: 2rem; /* 32px loose spacing */
```

### Border Radius

```css
/* Small elements (buttons, inputs) */
border-radius: 0.75rem; /* 12px */

/* Medium elements (cards) */
border-radius: 1rem; /* 16px */

/* Large elements (modals) */
border-radius: 1.5rem; /* 24px */

/* Circular (avatars, icons) */
border-radius: 9999px; /* Full circle */
```

---

## 🖼️ Component Examples

### Stat Card

```tsx
<Card className="glass-card-purple glass-hover cursor-pointer">
  <CardHeader className="pb-2">
    <CardTitle className="text-sm font-heading text-white/70">
      Token Balance
    </CardTitle>
  </CardHeader>
  <CardContent className="space-y-2">
    <p className="text-2xl font-heading font-medium text-white">32,450 VLR</p>
    <p className="text-xs font-body text-emerald-300">+4.2% vs last 24h</p>
  </CardContent>
</Card>
```

---

### Form Input

```tsx
<div className="space-y-2">
  <label className="text-xs font-body uppercase tracking-wide text-white/50">
    Amount
  </label>
  <Input
    placeholder="0.25"
    className="backdrop-blur-md bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-purple-400/50 focus:ring-2 focus:ring-purple-400/20"
  />
</div>
```

---

### Action Button

```tsx
<Button
  type="submit"
  disabled={isPending}
  className="btn-glass-primary w-full font-heading font-medium"
>
  {isPending ? (
    <>
      <Loader2 className="mr-2 size-4 animate-spin" />
      Processing...
    </>
  ) : (
    "Submit Transaction"
  )}
</Button>
```

---

### Navigation Link

```tsx
<Link
  href="/presale"
  className="flex items-center gap-3 px-4 py-2.5 rounded-xl font-heading text-sm text-white/70 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
>
  <Coins className="size-5" />
  Presale
</Link>
```

---

### Toast Notifications

```tsx
// Success Toast
toast.success("Transaction successful", {
  description: "Your tokens have been staked",
});

// Error Toast
toast.error("Transaction failed", {
  description: "Insufficient balance for gas fees",
});

// Warning Toast
toast.warning("Network congestion", {
  description: "Transaction may take longer than usual",
});

// Info Toast
toast.info("Wallet connected", {
  description: "Connected to Sepolia testnet",
});

// Loading Toast
toast.loading("Processing transaction...", {
  description: "Please wait while we confirm",
});
```

**Toast Styling** (in `sonner.tsx`):

```typescript
toastOptions={{
  classNames: {
    toast: "backdrop-blur-xl bg-white/10 border border-white/20 shadow-xl shadow-black/40",
    title: "font-heading text-white font-medium",
    description: "font-body text-white/70",
    success: "border-emerald-400/30 bg-emerald-500/10 shadow-emerald-900/30",
    error: "border-rose-400/30 bg-rose-500/10 shadow-rose-900/30",
    warning: "border-amber-400/30 bg-amber-500/10 shadow-amber-900/30",
    info: "border-indigo-400/30 bg-indigo-500/10 shadow-indigo-900/30",
  },
}}
```

**Visual Effect**:

- Glassmorphic background with backdrop blur
- Type-specific colored borders and backgrounds
- Montserrat for titles, Nunito for descriptions
- Smooth animations and transitions
- Consistent with overall design system

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile first approach */
/* Base styles: 320px - 640px */

/* Tablet */
@media (min-width: 768px) {
  /* md: breakpoint */
}

/* Desktop */
@media (min-width: 1024px) {
  /* lg: breakpoint */
}

/* Large Desktop */
@media (min-width: 1280px) {
  /* xl: breakpoint */
}

/* Extra Large Desktop */
@media (min-width: 1536px) {
  /* 2xl: breakpoint */
}
```

### Responsive Patterns

```tsx
/* Stack on mobile, grid on desktop */
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

/* Hide on mobile, show on desktop */
<div className="hidden md:flex">

/* Show on mobile, hide on desktop */
<div className="flex md:hidden">

/* Responsive text sizes */
<h1 className="text-2xl md:text-3xl lg:text-4xl">

/* Responsive padding */
<div className="p-4 md:p-6 lg:p-8">
```

---

## ♿ Accessibility Guidelines

### Contrast Ratios

- **Normal text**: Minimum 4.5:1 contrast ratio
- **Large text**: Minimum 3:1 contrast ratio
- **Interactive elements**: Minimum 3:1 contrast ratio

### Focus Indicators

```css
/* Always provide visible focus indicators */
:focus-visible {
  outline: 2px solid rgba(168, 85, 247, 0.5);
  outline-offset: 2px;
}
```

### Touch Targets

```css
/* Minimum 44x44px for touch targets */
button,
a,
[role="button"] {
  min-height: 44px;
  min-width: 44px;
}
```

### Screen Reader Support

```tsx
/* Use semantic HTML */
<button aria-label="Connect wallet">
  <Wallet className="size-5" />
</button>

/* Provide text alternatives */
<img src="logo.svg" alt="Velirion logo" />
```

---

## 🎨 Design Tokens (CSS Variables)

### Complete Token Set

```css
:root {
  /* Colors */
  --color-purple-primary: rgba(168, 85, 247, 1);
  --color-indigo-primary: rgba(99, 102, 241, 1);
  --color-fuchsia-primary: rgba(217, 70, 239, 1);

  /* Glass opacity levels */
  --glass-subtle: rgba(255, 255, 255, 0.05);
  --glass-light: rgba(255, 255, 255, 0.1);
  --glass-medium: rgba(255, 255, 255, 0.2);

  /* Blur amounts */
  --blur-sm: blur(8px);
  --blur-md: blur(12px);
  --blur-lg: blur(16px);
  --blur-xl: blur(24px);

  /* Shadows */
  --shadow-glass: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
  --shadow-glow-purple: 0 20px 25px -5px rgba(76, 29, 149, 0.3);
  --shadow-glow-indigo: 0 20px 25px -5px rgba(30, 27, 75, 0.3);

  /* Border radius */
  --radius-sm: 0.75rem;
  --radius-md: 1rem;
  --radius-lg: 1.5rem;

  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
}
```

---

## 📚 Usage Guidelines

### Do's ✅

- Use glassmorphic effects for depth and hierarchy
- Maintain consistent blur levels across similar elements
- Apply hover states to all interactive elements
- Use Montserrat for headings and Nunito for body text
- Ensure minimum 44px touch targets on mobile
- Test contrast ratios for accessibility
- Use semantic color variants (purple for primary, indigo for secondary)

### Don'ts ❌

- Don't overuse blur effects (causes performance issues)
- Don't mix hard gradients with glass effects
- Don't use pure white backgrounds on glass cards
- Don't forget cursor-pointer on clickable elements
- Don't use tiny text (<12px) for important information
- Don't rely solely on color to convey information
- Don't create glass effects on glass (double blur)

---

## 🔧 Development Tips

### Performance Optimization

```css
/* Use will-change for animated elements */
.animated-card {
  will-change: transform;
}

/* Remove will-change after animation */
.animated-card:not(:hover) {
  will-change: auto;
}

/* Use transform instead of position for animations */
/* Good */
transform: translateY(-2px);

/* Bad */
top: -2px;
```

### Browser Compatibility

```css
/* Fallback for backdrop-filter */
@supports not (backdrop-filter: blur(10px)) {
  .glass-card {
    background: rgba(0, 0, 0, 0.8);
  }
}
```

---

**Design System Complete!** 🎨  
_Use this reference to maintain visual consistency across the Velirion Testing Hub._
