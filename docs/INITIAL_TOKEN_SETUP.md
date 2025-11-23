# Initial Token Setup Guide

**Date**: November 3, 2025  
**Purpose**: Mint initial VLR and SPL tokens for testing

---

## 🎯 Overview

To test the Velirion Testing Hub, you need initial token balances. This guide shows how to mint VLR (Ethereum) and SPL (Solana) tokens.

---

## 💎 Ethereum VLR Tokens (Sepolia)

### Contract Address
- **VelirionToken**: `0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9`

### Method 1: Using Hardhat Script

1. Navigate to contracts directory:
```bash
cd contracts
```

2. Create a mint script `scripts/mint-vlr.ts`:
```typescript
import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  
  // VelirionToken address on Sepolia
  const tokenAddress = "0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9";
  
  // Get contract instance
  const VelirionToken = await ethers.getContractAt("VelirionToken", tokenAddress);
  
  // Mint 1,000,000 VLR tokens (18 decimals)
  const amount = ethers.parseEther("1000000");
  
  console.log(`Minting ${ethers.formatEther(amount)} VLR to ${deployer.address}...`);
  
  const tx = await VelirionToken.mint(deployer.address, amount);
  await tx.wait();
  
  console.log("✅ Minted successfully!");
  console.log(`Transaction: ${tx.hash}`);
  
  // Check balance
  const balance = await VelirionToken.balanceOf(deployer.address);
  console.log(`New balance: ${ethers.formatEther(balance)} VLR`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

3. Run the script:
```bash
npx hardhat run scripts/mint-vlr.ts --network sepolia
```

### Method 2: Using Etherscan

1. Go to [Sepolia Etherscan](https://sepolia.etherscan.io/address/0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9#writeContract)
2. Connect your wallet
3. Find the `mint` function
4. Enter:
   - `to`: Your wallet address
   - `amount`: `1000000000000000000000000` (1M tokens with 18 decimals)
5. Click "Write" and confirm transaction

### Method 3: Using Cast (Foundry)

```bash
cast send 0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9 \
  "mint(address,uint256)" \
  YOUR_ADDRESS \
  1000000000000000000000000 \
  --rpc-url https://sepolia.infura.io/v3/YOUR_KEY \
  --private-key YOUR_PRIVATE_KEY
```

---

## 🌟 Solana SPL Tokens (Devnet)

### Token Details
- **Program ID**: `CehR3hndPUMTtLJe2hzQo9Hu538KTb2TdbjPugVP72Tr`
- **Mint Address**: `CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM`
- **Decimals**: 9

### Method 1: Using Solana CLI

1. Install Solana CLI (if not installed):
```bash
sh -c "$(curl -sSfL https://release.solana.com/v1.18.0/install)"
```

2. Set to Devnet:
```bash
solana config set --url https://api.devnet.solana.com
```

3. Airdrop SOL for transaction fees:
```bash
solana airdrop 2
```

4. Create token account (if not exists):
```bash
spl-token create-account CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM
```

5. Mint tokens (requires mint authority):
```bash
spl-token mint CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM 1000000
```

### Method 2: Using Anchor Script

1. Navigate to Solana directory:
```bash
cd solana
```

2. Create mint script `scripts/mint-spl.ts`:
```typescript
import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { 
  TOKEN_PROGRAM_ID,
  getAssociatedTokenAddress,
  createAssociatedTokenAccountInstruction,
  createMintToInstruction,
} from "@solana/spl-token";

async function main() {
  // Setup
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  
  const mintAddress = new anchor.web3.PublicKey("CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM");
  const wallet = provider.wallet.publicKey;
  
  // Get or create associated token account
  const ata = await getAssociatedTokenAddress(mintAddress, wallet);
  
  console.log(`Wallet: ${wallet.toString()}`);
  console.log(`Token Account: ${ata.toString()}`);
  
  // Check if account exists
  const accountInfo = await provider.connection.getAccountInfo(ata);
  
  if (!accountInfo) {
    console.log("Creating token account...");
    const createIx = createAssociatedTokenAccountInstruction(
      wallet,
      ata,
      wallet,
      mintAddress
    );
    
    const tx = new anchor.web3.Transaction().add(createIx);
    await provider.sendAndConfirm(tx);
    console.log("✅ Token account created!");
  }
  
  // Mint tokens (1,000,000 with 9 decimals)
  const amount = 1_000_000 * 10 ** 9;
  
  console.log(`Minting ${amount / 10 ** 9} SPL tokens...`);
  
  const mintIx = createMintToInstruction(
    mintAddress,
    ata,
    wallet, // mint authority
    amount,
    [],
    TOKEN_PROGRAM_ID
  );
  
  const tx = new anchor.web3.Transaction().add(mintIx);
  const sig = await provider.sendAndConfirm(tx);
  
  console.log("✅ Minted successfully!");
  console.log(`Signature: ${sig}`);
  
  // Check balance
  const balance = await provider.connection.getTokenAccountBalance(ata);
  console.log(`New balance: ${balance.value.uiAmount} SPL`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

3. Run the script:
```bash
anchor run mint-spl
```

### Method 3: Using Solana Explorer

1. Go to [Solana Explorer (Devnet)](https://explorer.solana.com/?cluster=devnet)
2. Search for mint: `CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM`
3. Use a tool like [Solana Token Faucet](https://spl-token-faucet.com/) (if available)

---

## 🔧 Quick Setup Script

Create `scripts/setup-test-tokens.sh`:

```bash
#!/bin/bash

echo "🚀 Setting up test tokens for Velirion Testing Hub"
echo ""

# Ethereum VLR
echo "📝 Minting Ethereum VLR tokens..."
cd contracts
npx hardhat run scripts/mint-vlr.ts --network sepolia
cd ..

# Solana SPL
echo ""
echo "📝 Minting Solana SPL tokens..."
cd solana
solana airdrop 2
anchor run mint-spl
cd ..

echo ""
echo "✅ Token setup complete!"
echo "🎉 You can now test the Velirion Testing Hub"
```

Make it executable:
```bash
chmod +x scripts/setup-test-tokens.sh
```

Run it:
```bash
./scripts/setup-test-tokens.sh
```

---

## 📊 Recommended Initial Balances

For comprehensive testing:

- **VLR (Ethereum)**: 1,000,000 tokens
- **SPL (Solana)**: 1,000,000 tokens
- **ETH (Sepolia)**: 0.5 ETH (for gas)
- **SOL (Devnet)**: 2 SOL (for transaction fees)

---

## 🔍 Verify Balances

### Ethereum
```bash
# Using cast
cast call 0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9 \
  "balanceOf(address)(uint256)" \
  YOUR_ADDRESS \
  --rpc-url https://sepolia.infura.io/v3/YOUR_KEY
```

### Solana
```bash
# Using spl-token
spl-token balance CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM
```

---

## ⚠️ Important Notes

1. **Mint Authority**: You must have mint authority to mint tokens
2. **Devnet Only**: These instructions are for Devnet/Sepolia testnet only
3. **Gas Fees**: Ensure you have ETH/SOL for transaction fees
4. **Rate Limits**: Solana airdrops have rate limits (max 2 SOL per request)

---

## 🆘 Troubleshooting

### "Insufficient funds for gas"
- Airdrop more testnet ETH/SOL

### "Mint authority required"
- Ensure you're using the wallet that deployed the contracts

### "Token account doesn't exist"
- Create associated token account first

### "Transaction failed"
- Check RPC endpoint is working
- Verify network (Sepolia/Devnet)
- Ensure sufficient gas/SOL

---

**Next Steps**: After minting tokens, refresh the Velirion Testing Hub dashboard to see your balances!

