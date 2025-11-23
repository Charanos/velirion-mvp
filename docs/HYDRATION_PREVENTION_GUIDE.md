cd# React Hydration Error Prevention Guide

## Overview

This document outlines best practices to prevent React hydration errors in the Velirion dashboard application. Hydration errors occur when server-rendered HTML doesn't match the initial client render.

## ✅ Completed Fixes (Nov 4, 2025)

### 1. PageShell Component

**Issue**: `window.innerWidth` access during initial state caused server/client mismatch
**Solution**:

- Always initialize state as `false` (not accessing window)
- Update state in `useEffect` after component mounts
- Added `mounted` state to track client-side hydration

### 2. WalletSummary Component

**Issue**: Balance formatting differences between server and client
**Solution**:

- Added `mounted` state check
- Used `useMemo` for all formatted values
- Ensured consistent initial render state

### 3. StatCardsRow Component

**Issue**: `toString()` errors from invalid data types
**Solution**:

- Created `safeFormatBalance` utility in `lib/utils/formatters.ts`
- Added comprehensive null/undefined/NaN/Infinity checks
- Used safe formatter across all balance displays

### 4. LatestTransactions Component

**Issue**: `Date.now()` causing different timestamps between server/client
**Solution**:

- Added `mounted` state
- Show "Loading..." until client-side mount
- Prevents timestamp calculation during SSR

### 5. TransactionHistoryCard Component

**Issue**: Same `Date.now()` issue as LatestTransactions
**Solution**: Same pattern as LatestTransactions

### 6. TokenSummaryCards Component

**Issue**: Number formatting without proper guards
**Solution**:

- Added `mounted` state
- Used `safeToFixed` utility
- Consistent loading states

### 7. useDao Hook

**Issue**: Spreading non-iterable arrays from contract data
**Solution**:

- Added `Array.isArray()` checks before spreading
- Safe fallbacks for undefined/null values

## 🛡️ Prevention Rules

### Rule 1: No Window/Document Access During Initial Render

```tsx
// ❌ WRONG - causes hydration error
const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

// ✅ CORRECT - safe pattern
const [mounted, setMounted] = useState(false);
const [isDesktop, setIsDesktop] = useState(false);

useEffect(() => {
  setMounted(true);
  setIsDesktop(window.innerWidth >= 1024);
}, []);
```

### Rule 2: No Date.now() or Math.random() in Render

```tsx
// ❌ WRONG - different values on server/client
<p>{new Date().toLocaleString()}</p>;

// ✅ CORRECT - only render after mount
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);

return mounted ? <p>{new Date().toLocaleString()}</p> : <p>Loading...</p>;
```

### Rule 3: Always Use Safe Formatters

```tsx
import { safeFormatBalance, safeToFixed } from "@/lib/utils/formatters";

// ❌ WRONG - can cause errors with null/undefined
const formatted = balance.toFixed(2);

// ✅ CORRECT - handles all edge cases
const formatted = safeToFixed(balance, 2);
```

### Rule 4: Check Data Before Operations

```tsx
// ❌ WRONG - assumes data is always valid
const targets = [...proposalResult[3]];

// ✅ CORRECT - validate before spreading
const targets = Array.isArray(proposalResult[3]) ? [...proposalResult[3]] : [];
```

### Rule 5: Use useMemo for Computed Values

```tsx
// ✅ CORRECT - memoize to prevent inconsistent calculations
const formattedBalance = useMemo(() => {
  if (!mounted) return "--";
  if (loading) return "Loading…";
  return safeFormatBalance(balance);
}, [mounted, loading, balance]);
```

### Rule 6: Consistent Loading States

```tsx
// ✅ CORRECT - ensure server and client show same initial state
if (!mounted || isLoading) {
  return <LoadingSkeleton />;
}

return <ActualContent />;
```

## 📁 Safe Formatter Utilities

Located at: `client/lib/utils/formatters.ts`

### Available Functions:

- `safeFormatBalance(balance, decimals)` - Format numbers with locale strings
- `safeFormatNumber(value, decimals)` - Handle bigint/number/string
- `safeToFixed(value, decimals)` - Safe toFixed with guards
- `safeParseFloat(value)` - Parse with fallback to 0

### Usage:

```tsx
import { safeFormatBalance, safeToFixed } from "@/lib/utils/formatters";

const display = safeFormatBalance(userBalance, 2);
const fixed = safeToFixed(price, 4);
```

## 🔍 How to Identify Hydration Issues

### Console Warnings:

```
Warning: Text content did not match. Server: "X" Client: "Y"
Warning: Expected server HTML to contain a matching <div> in <div>
```

### Common Causes:

1. ✗ Using `window`, `document`, `navigator` in initial render
2. ✗ Using `Date.now()`, `Math.random()` directly in render
3. ✗ Locale-specific date/number formatting without guards
4. ✗ Third-party scripts manipulating DOM before React hydrates
5. ✗ Conditional rendering based on browser-only data
6. ✗ Invalid HTML nesting (e.g., `<div>` inside `<p>`)

## 🚀 Testing Checklist

Before deploying new components:

- [ ] No `window`/`document` access in initial state
- [ ] All formatters use safe utilities
- [ ] `Date.now()` calls are inside `useEffect` or guarded by `mounted`
- [ ] All data operations have null/undefined checks
- [ ] `mounted` state used for client-only rendering
- [ ] useMemo used for expensive calculations
- [ ] Consistent server/client initial states
- [ ] Test with dev server restart (not just hot reload)

## 📚 Additional Resources

- [Next.js Hydration Docs](https://nextjs.org/docs/messages/react-hydration-error)
- [React Hydration Guide](https://react.dev/reference/react-dom/client/hydrateRoot)
- Component Examples: See fixed components in `/client/components/dashboard/`

## 🔄 Component Pattern Template

Use this pattern for new client components:

```tsx
"use client";

import { useEffect, useState } from "react";
import { safeFormatBalance } from "@/lib/utils/formatters";

export function MyComponent() {
  const [mounted, setMounted] = useState(false);
  const { data, loading } = useMyHook();

  useEffect(() => {
    setMounted(true);
  }, []);

  const formattedValue = useMemo(() => {
    if (!mounted || loading) return "Loading...";
    return safeFormatBalance(data);
  }, [mounted, loading, data]);

  return (
    <div>
      {!mounted ? (
        <LoadingSkeleton />
      ) : (
        <ActualContent value={formattedValue} />
      )}
    </div>
  );
}
```

---

**Last Updated**: November 4, 2025  
**Status**: All known hydration issues resolved  
**Next Review**: When adding new client components
