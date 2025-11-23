# Troubleshooting Guide

**Date**: November 3, 2025

---

## 🔧 Common Issues & Solutions

### 1. Environment Variables Not Loading (Zero Address Error)

**Symptoms:**

```
spender: 0x0000000000000000000000000000000000000000
```

**Cause:** Next.js hasn't picked up `.env.local` changes or cache is stale.

**Solutions:**

#### Option A: Restart Dev Server (Quick Fix)

```bash
# Stop the dev server (Ctrl+C)
# Then restart
cd client
npm run dev
```

#### Option B: Clear Next.js Cache (Recommended)

```bash
cd client

# Delete cache folders
rm -rf .next
rm -rf node_modules/.cache

# Restart
npm run dev
```

#### Option C: Full Clean Restart

```bash
cd client

# Clean everything
rm -rf .next
rm -rf node_modules/.cache
rm -rf out

# Reinstall (if needed)
npm install

# Start fresh
npm run dev
```

#### Option D: Verify Environment Variables

```bash
# Check if .env.local exists
cat .env.local

# Should show:
NEXT_PUBLIC_STAKING_ADDRESS=0xA4F6E47A2d3a4B0f330C04fCb9c9D4B34A66232F
```

---

### 2. WalletConnect/Reown Allowlist Error

**Error:**

```
Origin http://localhost:3000 not found on Allowlist
```

**Cause:** WalletConnect Cloud project needs localhost configured.

**Solutions:**

#### Option A: Update WalletConnect Cloud (Recommended)

1. Go to https://cloud.reown.com/
2. Sign in with your account
3. Select your project (ID: `1f8e4b4019a2fdd0f00bc1b6f83e8c1c`)
4. Go to "Settings" → "Allowed Origins"
5. Add: `http://localhost:3000`
6. Add: `http://localhost:3001` (backup port)
7. Save changes

#### Option B: Use Different Project ID

1. Create new project at https://cloud.reown.com/
2. Copy new Project ID
3. Update `.env.local`:

```bash
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_new_project_id
```

4. Restart dev server

#### Option C: Temporary Workaround (Testing Only)

The error won't prevent wallet connection in most cases. You can ignore it during local development.

---

### 3. Gas Limit Too High Error

**Error:**

```
transaction gas limit too high (cap: 16777216, tx: 20938518)
```

**Cause:** Sepolia testnet has gas limit caps.

**Solution:**
This is usually caused by the zero address issue above. Fix the environment variables first, then retry.

If it persists:

```typescript
// In your transaction, add gas limit:
const tx = await writeContract({
  // ... other params
  gas: 500000n, // Explicit gas limit
});
```

---

### 4. Insufficient Funds for Gas

**Error:**

```
insufficient funds for gas
```

**Solutions:**

#### Get Sepolia ETH:

```bash
# Use faucets:
# 1. https://sepoliafaucet.com/
# 2. https://www.alchemy.com/faucets/ethereum-sepolia
# 3. https://faucet.quicknode.com/ethereum/sepolia
```

#### Check Balance:

```bash
cast balance YOUR_ADDRESS --rpc-url https://sepolia.infura.io/v3/YOUR_KEY
```

---

### 5. Contract Reverted Without Reason

**Possible Causes:**

1. Insufficient token balance
2. Insufficient allowance
3. Contract paused
4. Invalid parameters

**Debug Steps:**

```bash
# Check VLR balance
cast call 0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9 \
  "balanceOf(address)(uint256)" \
  YOUR_ADDRESS \
  --rpc-url https://sepolia.infura.io/v3/YOUR_KEY

# Check allowance
cast call 0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9 \
  "allowance(address,address)(uint256)" \
  YOUR_ADDRESS \
  0xA4F6E47A2d3a4B0f330C04fCb9c9D4B34A66232F \
  --rpc-url https://sepolia.infura.io/v3/YOUR_KEY

# Check if contract is paused
cast call 0xA4F6E47A2d3a4B0f330C04fCb9c9D4B34A66232F \
  "paused()(bool)" \
  --rpc-url https://sepolia.infura.io/v3/YOUR_KEY
```

---

### 6. Solana Transaction Failed

**Error:**

```
Transaction simulation failed
```

**Solutions:**

#### Check SOL Balance:

```bash
solana balance
# Should be > 0.01 SOL
```

#### Airdrop More SOL:

```bash
solana airdrop 2
```

#### Check Network:

```bash
solana config get
# Should show: https://api.devnet.solana.com
```

---

### 7. Token Balance Not Updating

**Cause:** React Query cache or RPC delay.

**Solutions:**

#### Force Refresh:

```bash
# In browser console:
window.location.reload()
```

#### Clear React Query Cache:

Add this to your component:

```typescript
import { useQueryClient } from "@tanstack/react-query";

const queryClient = useQueryClient();
queryClient.invalidateQueries(); // Force refetch all
```

---

### 8. TypeScript Errors After Changes

**Error:**

```
Type 'undefined' is not assignable to type 'string'
```

**Solutions:**

#### Restart TypeScript Server:

In VS Code:

1. Press `Ctrl+Shift+P`
2. Type "TypeScript: Restart TS Server"
3. Press Enter

#### Check Types:

```bash
cd client
npm run type-check
```

---

## 🚀 Quick Diagnostic Checklist

When something breaks, run through this:

```bash
# 1. Check environment variables
cat client/.env.local

# 2. Check dev server is running
# Should see: "Ready on http://localhost:3000"

# 3. Check wallet is connected
# In browser: Check MetaMask/Phantom

# 4. Check network
# MetaMask: Should be on "Sepolia"
# Phantom: Should be on "Devnet"

# 5. Check balances
# ETH: Should have > 0.01 ETH
# SOL: Should have > 0.01 SOL
# VLR: Should have tokens

# 6. Clear cache and restart
rm -rf client/.next
cd client && npm run dev
```

---

## 📞 Still Having Issues?

### Check Logs:

**Browser Console:**

```
F12 → Console tab
```

**Terminal:**

```
Check the terminal where npm run dev is running
```

**Network Tab:**

```
F12 → Network tab → Filter: Fetch/XHR
```

### Common Log Messages:

✅ **Good:**

```
⚡ Ready on http://localhost:3000
✓ Compiled successfully
```

❌ **Bad:**

```
⚠️ Missing NEXT_PUBLIC_STAKING_ADDRESS
Error: Cannot read property of undefined
Failed to fetch
```

---

## 🔍 Advanced Debugging

### Enable Verbose Logging:

Add to `.env.local`:

```bash
NEXT_PUBLIC_DEBUG=true
```

### Check Contract Calls:

```typescript
// Add console logs in hooks
console.log("Contract address:", STAKING_CONFIG.address);
console.log("User address:", address);
console.log("Args:", args);
```

### Test Contract Directly:

```bash
# Using cast
cast call STAKING_ADDRESS \
  "getUserStakingInfo(address)" \
  YOUR_ADDRESS \
  --rpc-url https://sepolia.infura.io/v3/YOUR_KEY
```

---

**Most issues are solved by restarting the dev server or clearing the Next.js cache!** 🎉
