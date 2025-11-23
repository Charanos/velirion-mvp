# Fixing Null Address Issue - Complete Guide

## Problem Summary

Transactions are failing with error:
```
to: 0x0000000000000000000000000000000000000000
```

This means contract addresses are not being loaded from environment variables.

## Root Cause

Next.js caches environment variables at build/start time. If you:
1. Added `.env.local` after starting the dev server
2. Modified `.env.local` without restarting
3. Have a typo in variable names

The app will use cached null addresses.

## Solution Steps

### Step 1: Verify .env.local File

Ensure `client/.env.local` exists with all addresses:

```env
# Ethereum Sepolia
NEXT_PUBLIC_TOKEN_ADDRESS=0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9
NEXT_PUBLIC_PRESALE_ADDRESS=0xAF8021201524b1E487350F48D5609dFE7ecBb529
NEXT_PUBLIC_REFERRAL_ADDRESS=0xAd126Bfd9F1781085E15cF9Fd0405A371Fd22FD8
NEXT_PUBLIC_STAKING_ADDRESS=0xA4F6E47A2d3a4B0f330C04fCb9c9D4B34A66232F
NEXT_PUBLIC_DAO_ADDRESS=0x498Da63aC742DaDA798D9cBfcC2DF192E8B4A3FE
NEXT_PUBLIC_USDC_ADDRESS=0xF036E0Ce0f69C3ff6660C240619872f923e58ebc
NEXT_PUBLIC_USDT_ADDRESS=0x96f7e7bDc6d2403e5FeEa154591566469c6aCA13

# Solana Devnet
NEXT_PUBLIC_SOLANA_PROGRAM_ID=CehR3hndPUMTtLJe2hzQo9Hu538KTb2TdbjPugVP72Tr
NEXT_PUBLIC_SOLANA_MINT=CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM

# MongoDB
MONGODB_URI="mongodb+srv://dennismunge960_db_user:I2hKjzkAJQuDZE64@cluster0.cobf1gt.mongodb.net/?appName=Cluster0"
```

### Step 2: **RESTART THE DEVELOPMENT SERVER**

This is the most important step!

```powershell
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### Step 3: Check Console for Diagnostics

After restarting, check the browser console. You should see:

```
🔍 Contract Configuration Diagnostics
=====================================
✅ Token      : 0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9
✅ Presale    : 0xAF8021201524b1E487350F48D5609dFE7ecBb529
✅ Referral   : 0xAd126Bfd9F1781085E15cF9Fd0405A371Fd22FD8
✅ Staking    : 0xA4F6E47A2d3a4B0f330C04fCb9c9D4B34A66232F
✅ DAO        : 0x498Da63aC742DaDA798D9cBfcC2DF192E8B4A3FE
✅ USDC       : 0xF036E0Ce0f69C3ff6660C240619872f923e58ebc
✅ USDT       : 0x96f7e7bDc6d2403e5FeEa154591566469c6aCA13
=====================================
✅ All contract addresses configured correctly
```

If you see ❌ marks, the environment variables are not loaded.

### Step 4: Verify in Code

Open browser DevTools Console and run:

```javascript
// Check if addresses are loaded
console.log('Token:', process.env.NEXT_PUBLIC_TOKEN_ADDRESS);
console.log('Presale:', process.env.NEXT_PUBLIC_PRESALE_ADDRESS);
```

**Note:** This won't work in browser console because `process.env` is replaced at build time. Instead, check the Network tab for failed transactions.

## Common Issues

### Issue 1: Server Not Restarted

**Symptom:** Still seeing null addresses after adding .env.local

**Solution:** Kill the dev server completely and restart:
```powershell
# Kill all node processes if needed
taskkill /F /IM node.exe
# Restart
npm run dev
```

### Issue 2: Wrong File Location

**Symptom:** .env.local not being read

**Solution:** Ensure file is at `client/.env.local`, NOT at project root

### Issue 3: Typo in Variable Names

**Symptom:** Some addresses work, others don't

**Solution:** Variable names must be EXACT:
- `NEXT_PUBLIC_PRESALE_ADDRESS` ✅
- `NEXT_PUBLIC_PRESALE` ❌
- `PRESALE_ADDRESS` ❌

### Issue 4: Build Cache

**Symptom:** Still not working after restart

**Solution:** Clear Next.js cache:
```powershell
# Delete .next folder
Remove-Item -Recurse -Force .next
# Restart
npm run dev
```

## Testing Each Contract

After fixing, test each feature:

### ✅ Token Transfer
- Go to Token page
- Transfer tokens
- Should see transaction in Recent Activity

### ✅ Token Burn
- Go to Token page → Burn tab
- Burn tokens
- Should appear in Recent Activity

### ✅ Presale
- Go to Presale page
- Buy with ETH
- Should work without null address error

### ✅ Staking
- Go to Staking page
- Stake tokens
- Approve should work (gas limit fixed)

### ✅ DAO
- Go to DAO page
- Create proposal or vote
- Should work without errors

## Burn Transaction Not Showing in Latest Transactions

The burn functionality works but doesn't appear in the dashboard's "Latest Transactions" card. This is because:

1. **Token page** uses `TransactionHistoryCard` - ✅ Shows burns
2. **Dashboard** uses `LatestTransactions` - ✅ Now shows all transaction types including burns

Both components now use the unified `transactionStore`, so all transactions (transfer, burn, stake, etc.) appear everywhere.

## MongoDB Integration

Transactions are now persisted to MongoDB:
- Survives page refreshes
- Shared across all testers
- 7-day retention in localStorage as backup

## Quick Verification Checklist

- [ ] `.env.local` file exists in `client/` directory
- [ ] All `NEXT_PUBLIC_*` variables are set
- [ ] Development server restarted after adding/modifying .env.local
- [ ] Browser console shows ✅ for all contracts
- [ ] Token transfers work
- [ ] Token burns work and appear in Recent Activity
- [ ] Presale works without null address error
- [ ] Staking approve works without gas limit error
- [ ] DAO operations work

## If Still Not Working

1. **Check terminal output** when starting dev server for any .env loading errors
2. **Clear browser cache** and hard refresh (Ctrl+Shift+R)
3. **Check MongoDB connection** - should see "✅ MongoDB connected successfully" in terminal
4. **Verify wallet is connected** - transaction store needs wallet address

## Support

If issues persist after following all steps:
1. Share the browser console output (especially the diagnostics)
2. Share the terminal output when starting `npm run dev`
3. Confirm the exact error message from MetaMask
