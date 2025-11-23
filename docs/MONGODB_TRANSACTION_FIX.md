# MongoDB Transaction Update Fix

## Issue
Transfer transactions were failing to update in MongoDB with 404 error:
```
PATCH http://localhost:3000/api/transactions 404 (Not Found)
Failed to update transaction in DB
```

Burn transactions worked fine.

## Root Cause

The issue occurred because:

1. **Race condition**: The `updateTransaction` call happened before the `POST` (create) completed
2. **Missing transaction**: PATCH endpoint couldn't find the transaction to update
3. **No fallback**: PATCH would fail instead of creating the transaction

## Solution Implemented

### 1. Upsert Support in API Route
Modified `PATCH /api/transactions` to create the transaction if it doesn't exist:

```typescript
// If transaction doesn't exist and we have enough data, create it
if (!transaction && type && amount && walletAddress) {
  console.log(`Transaction ${hash} not found, creating it...`);
  transaction = await Transaction.create({
    hash, type, amount, to, from,
    walletAddress: walletAddress.toLowerCase(),
    timestamp: timestamp || Date.now(),
    status: status || 'pending',
    blockNumber,
    chainId: 11155111,
  });
}
```

### 2. Full Transaction Data in Updates
Modified `transactionStore.ts` to pass complete transaction data when updating:

```typescript
updateTransaction: async (hash, updates) => {
  const existingTx = get().transactions.find(tx => tx.hash === hash);
  
  if (existingTx) {
    const fullUpdate = {
      ...updates,
      type: existingTx.type,
      amount: existingTx.amount,
      to: existingTx.to,
      from: existingTx.from,
      walletAddress: get().walletAddress,
      timestamp: existingTx.timestamp,
    };
    await updateTransactionInDB(hash, fullUpdate);
  }
}
```

### 3. Better Error Logging
Added detailed logging to track MongoDB operations:

```typescript
console.log('✅ Transaction saved to DB:', tx.hash.slice(0, 10));
console.log('✅ Transaction updated in DB:', hash.slice(0, 10), updates.status);
```

## How It Works Now

### Transfer Flow:
1. User submits transfer
2. Transaction hash generated
3. **Immediately**: Added to local state (instant UI update)
4. **Background**: POST to MongoDB (create transaction)
5. **On confirmation**: PATCH to MongoDB (update status)
   - If POST failed/delayed, PATCH will create it
   - If POST succeeded, PATCH will update it

### Burn Flow:
Same as transfer - both now work identically.

## Verification

After the fix, you should see in console:

```
✅ Transaction saved to DB: 0x1234abcd
✅ Transaction updated in DB: 0x1234abcd confirmed
```

Instead of:
```
❌ Failed to update transaction in DB
```

## Why Burn Worked But Transfer Didn't

This was likely timing-related:
- **Burn**: Slower transaction → POST completed before PATCH
- **Transfer**: Faster transaction → PATCH called before POST finished

The upsert fix handles both cases.

## Testing

Test both operations:

1. **Token Transfer**:
   - Go to Token page
   - Transfer tokens
   - Check console for ✅ messages
   - Verify appears in Recent Activity
   - Check MongoDB for transaction record

2. **Token Burn**:
   - Go to Token page → Burn tab
   - Burn tokens
   - Check console for ✅ messages
   - Verify appears in Recent Activity
   - Check MongoDB for transaction record

## Files Modified

- `client/app/api/transactions/route.ts` - Added upsert logic to PATCH
- `client/lib/stores/transactionStore.ts` - Pass full transaction data in updates
- Both files now have better error logging

## No Server Restart Needed

These are runtime fixes - just refresh your browser to get the updated code.

## Monitoring

Watch the browser console for:
- ✅ Success messages
- ❌ Error messages with details
- Transaction hashes being processed

## Fallback

Even if MongoDB fails:
- Transactions still work on blockchain
- Local state updates immediately
- localStorage keeps 7-day cache
- Users can always check Etherscan

MongoDB is for convenience and sharing across testers, not critical path.
