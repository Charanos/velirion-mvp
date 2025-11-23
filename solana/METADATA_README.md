# 🏷️ Velirion Token Metadata Setup

## 📦 Installation (Run this in WSL)

```bash
cd ~/velirion-sc/solana

# Install required packages
npm install @metaplex-foundation/mpl-token-metadata @solana/web3.js
```

## 🚀 Quick Start

### Step 1: Add Metadata to Token

```bash
# Run the metadata script
npm run add-metadata

# Or directly:
node scripts/add-metadata.js
```

### Step 2: Verify Metadata

```bash
# Verify metadata was added
npm run verify-metadata

# Or directly:
node scripts/verify-metadata.js
```

## 📊 What Gets Added

- **Name**: Velirion
- **Symbol**: VLR
- **Description**: Deflationary token with 0.5% burn
- **Logo**: (Will be added when hosted)

## 🔗 After Adding Metadata

Your token will display properly in:
- ✅ Phantom wallet
- ✅ Solflare wallet
- ✅ Solana Explorer
- ✅ Jupiter aggregator
- ✅ Raydium DEX

## 📍 Important Addresses

- **Mint**: `CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM`
- **Program**: `CehR3hndPUMTtLJe2hzQo9Hu538KTb2TdbjPugVP72Tr`
- **Network**: Devnet

## 🔍 View on Explorer

After adding metadata, view your token:
```
https://explorer.solana.com/address/CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM?cluster=devnet
```

## 💰 Cost

- One-time fee: ~0.01 SOL
- Make sure you have enough SOL in your wallet

## 🆘 Troubleshooting

### "Insufficient funds"
```bash
solana airdrop 1 --url devnet
```

### "Metadata already exists"
Metadata has already been added! Check the explorer link above.

### Network errors
Wait a moment and try again. Devnet can be slow sometimes.

## 📝 Files Created

- ✅ `scripts/add-metadata.js` - Adds metadata to token
- ✅ `scripts/verify-metadata.js` - Verifies metadata exists
- ✅ `metadata/token-metadata.json` - Token metadata JSON

## ✅ Next Steps

After adding metadata:
1. Verify on Solana Explorer
2. Check in Phantom wallet
3. Update documentation
4. Proceed with testing

---

**Ready?** Run: `npm run add-metadata`
