# ✅ UI Optimization Quick Checklist

**Quick Reference**: Step-by-step implementation tracker  
**Use with**: UI_OPTIMIZATION_IMPLEMENTATION_GUIDE.md

---

## 🚨 Phase 1: Critical Fixes (MUST DO FIRST)

### Environment Variables Fix
- [ ] Update `client/lib/config/contracts.ts`
- [ ] Add `getContractAddress()` helper function
- [ ] Replace direct `process.env` access with helper
- [ ] Add fallback addresses for development
- [ ] Test dev server starts without crashes
- [ ] Test all pages load (presale, staking, dao)

### WalletConnect Configuration
- [ ] Visit https://cloud.reown.com
- [ ] Login to project `1f8e4b4019a2fdd0f00bc1b6f83e8c1c`
- [ ] Add `https://velirion.vercel.app` to allowlist
- [ ] Add `https://*.vercel.app` for previews
- [ ] Add `http://localhost:3000` for local dev
- [ ] Wait 10 minutes for propagation
- [ ] Test connection on Vercel deployment

### MetaMask Error Handling
- [ ] Update `client/lib/config/providers.tsx`
- [ ] Add `handleWalletError()` function
- [ ] Wrap wallet providers in error boundary
- [ ] Add toast notifications for errors
- [ ] Test without MetaMask installed
- [ ] Test connection rejection flow

---

## 🎨 Phase 2: Glassmorphic Design

### Font Setup
- [ ] Update `client/app/layout.tsx`
- [ ] Import Montserrat from next/font/google
- [ ] Add `--font-montserrat` variable
- [ ] Update body className with all fonts
- [ ] Update `client/tailwind.config.ts`
- [ ] Add `font-heading` to fontFamily config

### Glassmorphic Utilities
- [ ] Update `client/app/globals.css`
- [ ] Add `.glass-card` utility class
- [ ] Add `.glass-card-purple` variant
- [ ] Add `.glass-card-indigo` variant
- [ ] Add `.glass-card-fuchsia` variant
- [ ] Add `.glass-hover` for interactions
- [ ] Add `.btn-glass` and `.btn-glass-primary`

### Update Components
- [ ] `components/dashboard/stat-cards-row.tsx`
  - [ ] Replace gradient with `glass-card-purple`
  - [ ] Add `glass-hover` class
  - [ ] Add `cursor-pointer` class
  - [ ] Use `font-heading` for titles
- [ ] `components/dashboard/wallet-summary.tsx`
  - [ ] Apply glass card styles
  - [ ] Update typography
- [ ] `components/dashboard/quick-trade-card.tsx`
  - [ ] Apply glass card styles
  - [ ] Update interactive elements
- [ ] `components/dashboard/overview-chart-placeholder.tsx`
  - [ ] Apply glass card styles
- [ ] `components/dashboard/latest-transactions.tsx`
  - [ ] Apply glass card styles
  - [ ] Update row hover states

### Custom Toast Notifications
- [ ] Update `components/ui/sonner.tsx`
  - [ ] Add glassmorphic toast styling
  - [ ] Update icon sizes to size-5
  - [ ] Add toastOptions with classNames
  - [ ] Success: emerald glass effect
  - [ ] Error: rose glass effect
  - [ ] Warning: amber glass effect
  - [ ] Info: indigo glass effect
- [ ] Update `app/globals.css`
  - [ ] Add toast notification styles
  - [ ] Add border-radius override
  - [ ] Add padding override
  - [ ] Add type-specific background colors
- [ ] Test all toast types
  - [ ] Success toast
  - [ ] Error toast
  - [ ] Warning toast
  - [ ] Info toast
  - [ ] Loading toast

### Update Page Components
- [ ] `app/presale/page.tsx`
  - [ ] Main card: `glass-card-purple glass-hover`
  - [ ] Stats card: `glass-card`
  - [ ] Referral card: `glass-card`
  - [ ] Notes card: `glass-card-indigo`
  - [ ] Inner cards: `border border-white/10 bg-white/5`
  - [ ] Add `cursor-pointer` to buttons
- [ ] `app/staking/page.tsx`
  - [ ] Main card: `glass-card-indigo glass-hover`
  - [ ] Rewards card: `glass-card`
  - [ ] Stakes card: `glass-card`
  - [ ] Checklist card: `glass-card-purple`
  - [ ] Update tier cards with glass effect
  - [ ] Add `cursor-pointer` to buttons
- [ ] `app/dao/page.tsx`
  - [ ] Proposal form: `glass-card-purple glass-hover`
  - [ ] Metrics card: `glass-card`
  - [ ] Proposals list: `glass-card`
  - [ ] Checklist: `glass-card-indigo`
  - [ ] Add `cursor-pointer` to vote buttons

---

## 🔄 Phase 3: Real Data Integration

### Dashboard Stat Cards
- [ ] Convert `stat-cards-row.tsx` to `"use client"`
- [ ] Import hooks:
  - [ ] `useTokenBalance`
  - [ ] `useStaking`
  - [ ] `useDao`
  - [ ] `useSolanaTokenBalance`
- [ ] Replace hardcoded values with hook data
- [ ] Add loading states with skeleton loaders
- [ ] Remove fake percentage changes (or calculate real ones)
- [ ] Test real-time updates

### Wallet Summary
- [ ] Convert to `"use client"`
- [ ] Import `useAccount`, `useBalance` from wagmi
- [ ] Import Solana wallet hooks
- [ ] Fetch real ETH balance
- [ ] Fetch real SOL balance
- [ ] Display actual wallet addresses
- [ ] Add loading states
- [ ] Test balance updates

### Quick Trade Card
- [ ] Import `usePresaleInfo` hook
- [ ] Fetch current phase price from contract
- [ ] Replace hardcoded `23,126.71` with real price
- [ ] Calculate real-time VLR amount
- [ ] Update form to use real data
- [ ] Test price updates

### Latest Transactions
- [ ] Import transaction hooks
- [ ] Fetch presale purchase history
- [ ] Fetch staking transactions
- [ ] Fetch DAO proposals
- [ ] Display real timestamps
- [ ] Show real transaction amounts
- [ ] Add "No transactions" empty state
- [ ] Test with real transactions

---

## 🎯 Phase 4: Interactive Elements

### Cursor Pointer Audit
- [ ] All `<Button>` components
- [ ] All `<Card>` clickable components
- [ ] All `<Link>` components
- [ ] All `<TabsTrigger>` components
- [ ] All `<select>` dropdowns
- [ ] Vote buttons in DAO page
- [ ] Claim buttons in presale/staking
- [ ] Stake/unstake buttons
- [ ] Wallet connect buttons

### Wallet Button Redesign
- [ ] Update `components/wallet/wallet-button.tsx`
- [ ] Replace outer container with `glass-card`
- [ ] Update "Connect Wallet" button:
  - [ ] Use `btn-glass-primary`
  - [ ] Add `font-heading`
  - [ ] Add `cursor-pointer`
- [ ] Update chain selector button:
  - [ ] Use `btn-glass`
  - [ ] Add `cursor-pointer`
- [ ] Update account button:
  - [ ] Use `btn-glass-primary`
  - [ ] Add `cursor-pointer`
- [ ] Test all connection states

### Loading States
- [ ] Add spinner component to all async operations
- [ ] Presale purchase buttons
- [ ] Staking stake/unstake buttons
- [ ] DAO vote/queue/execute buttons
- [ ] Token transfer buttons
- [ ] Claim buttons
- [ ] Balance displays

### Button States
- [ ] Add `disabled:cursor-not-allowed`
- [ ] Add `disabled:opacity-50`
- [ ] Add loading spinner icon
- [ ] Add "Processing..." text during operations
- [ ] Test disabled state prevents clicks

---

## 📱 Phase 5: Mobile Optimization

### Responsive Breakpoints
- [ ] Test at 320px (small mobile)
- [ ] Test at 375px (iPhone)
- [ ] Test at 768px (tablet)
- [ ] Test at 1024px (small desktop)
- [ ] Test at 1920px (large desktop)

### Mobile Navigation
- [ ] Create `components/dashboard/mobile-nav.tsx`
- [ ] Add hamburger menu icon
- [ ] Add slide-out sidebar
- [ ] Add close button
- [ ] Test touch interactions
- [ ] Add backdrop blur overlay

### Component Responsiveness
- [ ] Sidebar: collapsible on mobile
- [ ] Stat cards: stack on mobile
- [ ] Forms: full-width on mobile
- [ ] Tables: horizontal scroll
- [ ] Wallet button: stack vertically
- [ ] Modal dialogs: full-screen on mobile

### Touch Optimization
- [ ] Add min-height 44px to buttons
- [ ] Add min-width 44px to buttons
- [ ] Disable text selection on buttons
- [ ] Remove tap highlight color
- [ ] Add smooth scrolling

---

## 🧪 Testing Checklist

### Functional Testing
- [ ] All pages load without errors
- [ ] Wallet connection works (MetaMask)
- [ ] Wallet connection works (Phantom)
- [ ] Network switching works
- [ ] Presale purchases work
- [ ] Staking works
- [ ] DAO voting works
- [ ] Token transfers work
- [ ] Balance updates in real-time

### Visual Testing
- [ ] Glassmorphic cards render correctly
- [ ] Fonts load properly (Montserrat + Nunito)
- [ ] Colors match theme
- [ ] Hover states work
- [ ] Transitions smooth
- [ ] Loading states display
- [ ] Error states display

### Mobile Testing
- [ ] Navigation works on mobile
- [ ] Forms usable on mobile
- [ ] Buttons tappable (44px min)
- [ ] Text readable
- [ ] No horizontal scroll (except tables)
- [ ] Wallet connection works on mobile

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

### Performance Testing
- [ ] Lighthouse score >90
- [ ] No console errors
- [ ] No console warnings
- [ ] Fast page loads (<3s)
- [ ] Smooth animations (60fps)

---

## 🚀 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] No ESLint errors
- [ ] Git commits clean
- [ ] Branch up to date with main

### Vercel Preview
- [ ] Create PR with changes
- [ ] Test on Vercel preview URL
- [ ] Verify WalletConnect works
- [ ] Test all features on preview
- [ ] Check mobile on preview

### Production Deployment
- [ ] Merge PR to main
- [ ] Monitor Vercel deployment
- [ ] Test production URL
- [ ] Verify all features work
- [ ] Monitor error logs
- [ ] Update documentation

---

## 📊 Progress Tracker

### Phase 1: Critical Fixes
**Status**: ✅ Complete  
**Estimated Time**: 2-3 hours  
**Actual Time**: 1 hour

### Phase 2: Glassmorphic Design
**Status**: ✅ Complete  
**Estimated Time**: 3-4 hours  
**Actual Time**: 2 hours

### Phase 3: Real Data Integration
**Status**: ✅ Complete  
**Estimated Time**: 2-3 hours  
**Actual Time**: 0.5 hours (integrated with Phase 2)

### Phase 4: Interactive Elements
**Status**: ✅ Complete  
**Estimated Time**: 2-3 hours  
**Actual Time**: 0.5 hours (integrated with Phase 2)

### Phase 5: Mobile Optimization
**Status**: ⏳ Not Started (Optional - Future Enhancement)  
**Estimated Time**: 2 hours  
**Actual Time**: ___ hours

**Total Time**: ~4 hours (Phases 1-4 complete)

---

## 🎯 Priority Order

1. **CRITICAL** - Phase 1: Fix crashes and connection errors
2. **HIGH** - Phase 2: Implement glassmorphic design
3. **HIGH** - Phase 3: Replace placeholder data
4. **MEDIUM** - Phase 4: Add interactive polish
5. **OPTIONAL** - Phase 5: Mobile deep dive

---

## 📝 Notes & Issues

### Issues Encountered
- Issue 1: ___
- Issue 2: ___
- Issue 3: ___

### Deviations from Plan
- Change 1: ___
- Change 2: ___

### Additional Improvements
- Improvement 1: ___
- Improvement 2: ___

---

**Print this checklist and mark items as you complete them!** ✅
