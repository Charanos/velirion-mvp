# 🚀 Velirion Testing UI - Quick Start Guide

**Framework**: Next.js 14 + TypeScript + Tailwind  
**Purpose**: Interactive testing interface for Velirion contracts  
**Timeline**: 2-3 days development  
**Status**: Ready to build

---

## 📋 Overview

Build a Next.js testing UI that enables interactive testing of all Velirion smart contracts on Sepolia (Ethereum) and Devnet (Solana).

---

## ⚡ Quick Setup (30 minutes)

### Step 1: Create Project

```bash
npx create-next-app@latest velirion-testing-ui --typescript --tailwind --app
cd velirion-testing-ui
```

### Step 2: Install Core Dependencies

```bash
# Ethereum
npm install ethers wagmi @rainbow-me/rainbowkit viem

# Solana
npm install @solana/web3.js @solana/wallet-adapter-react @solana/wallet-adapter-react-ui @solana/wallet-adapter-wallets

# UI
npm install lucide-react sonner zustand react-hook-form zod

# shadcn/ui
npx shadcn@latest init
npx shadcn@latest add button card input tabs dialog
```

### Step 3: Environment Variables

Create `.env.local`:

```env
# Ethereum Sepolia
NEXT_PUBLIC_TOKEN_ADDRESS=0x4cC6C5a87db2035Ce3c64953e263D3153283BfD9
NEXT_PUBLIC_PRESALE_ADDRESS=0xAF8021201524b1E487350F48D5609dFE7ecBb529
NEXT_PUBLIC_REFERRAL_ADDRESS=0xAd126Bfd9F1781085E15cF9Fd0405A371Fd22FD8
NEXT_PUBLIC_STAKING_ADDRESS=0xA4F6E47A2d3a4B0f330C04fCb9c9D4B34A66232F
NEXT_PUBLIC_DAO_ADDRESS=0x498Da63aC742DaDA798D9cBfcC2DF192E8B4A3FE

# Solana Devnet
NEXT_PUBLIC_SOLANA_PROGRAM_ID=CehR3hndPUMTtLJe2hzQo9Hu538KTb2TdbjPugVP72Tr
NEXT_PUBLIC_SOLANA_MINT=CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM
```

---

## 🏗️ Project Structure

```
velirion-testing-ui/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── token/page.tsx        # Token ops
│   ├── presale/page.tsx      # Presale
│   ├── staking/page.tsx      # Staking
│   └── dao/page.tsx          # Governance
├── components/
│   ├── wallet/               # Wallet connection
│   ├── token/                # Token components
│   └── ui/                   # shadcn components
├── lib/
│   ├── hooks/                # Custom hooks
│   ├── config/               # Contracts config
│   └── utils/                # Utilities
└── .env.local                # Environment
```

---

## 🎯 Core Features to Build

### 1. Wallet Connection (Day 1 Morning)

- MetaMask for Ethereum
- Phantom for Solana
- Balance display
- Network switcher

### 2. Token Operations (Day 1 Afternoon)

- Transfer tokens
- Burn tokens
- View balance
- Transaction history

### 3. Presale Interface (Day 2 Morning)

- Buy with ETH/USDT/USDC
- Apply referral codes
- View contributions
- Phase information

### 4. Staking Dashboard (Day 2 Afternoon)

- Stake in 4 tiers
- View positions
- Calculate rewards
- Unstake with penalties

### 5. DAO Governance (Day 3 Morning)

- Create proposals
- Vote on proposals
- View voting power
- Execute proposals

### 6. Solana Integration (Day 3 Afternoon)

- SPL token transfers
- Burn verification
- Transaction monitoring

---

## 💻 Key Code Snippets

### Wallet Setup

```typescript
// lib/config/wagmi.ts
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { sepolia } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "Velirion Testing",
  projectId: "YOUR_PROJECT_ID",
  chains: [sepolia],
});
```

### Token Hook

```typescript
// lib/hooks/useToken.ts
import { useWriteContract } from "wagmi";
import { parseEther } from "viem";

export function useToken() {
  const { writeContract } = useWriteContract();

  const transfer = (to: string, amount: string) => {
    return writeContract({
      address: process.env.NEXT_PUBLIC_TOKEN_ADDRESS,
      abi: TOKEN_ABI,
      functionName: "transfer",
      args: [to, parseEther(amount)],
    });
  };

  return { transfer };
}
```

### Transfer Component

```typescript
// components/token/TransferForm.tsx
"use client";
import { useState } from "react";
import { useToken } from "@/lib/hooks/useToken";
import { Button } from "@/components/ui/button";

export function TransferForm() {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const { transfer } = useToken();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await transfer(to, amount);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={to} onChange={(e) => setTo(e.target.value)} />
      <input value={amount} onChange={(e) => setAmount(e.target.value)} />
      <Button type="submit">Transfer</Button>
    </form>
  );
}
```

---

## 📦 Required ABIs

Copy these from your project:

```
velirion-sc/artifacts/contracts/
├── VelirionToken.sol/VelirionToken.json
├── PresaleContractV2.sol/PresaleContractV2.json
├── VelirionReferral.sol/VelirionReferral.json
├── VelirionStaking.sol/VelirionStaking.json
└── VelirionDAO.sol/VelirionDAO.json
```

Place in: `velirion-testing-ui/lib/config/abis/`

---

## 🧪 Testing Workflow

### Daily Testing Routine

1. **Connect Wallet** → Verify balance
2. **Token Operations** → Transfer & burn
3. **Presale** → Purchase with each payment method
4. **Staking** → Stake in each tier
5. **DAO** → Create & vote on proposal
6. **Solana** → Transfer SPL tokens

### Test Checklist

- [ ] Wallet connects successfully
- [ ] Token transfers work
- [ ] Burn mechanism verified (0.5%)
- [ ] Presale purchases complete
- [ ] Referral codes apply
- [ ] Staking deposits work
- [ ] Rewards calculate correctly
- [ ] DAO proposals create
- [ ] Voting works
- [ ] Solana transfers succeed

---

## 🎨 UI Design Tips

### Color Scheme

```css
:root {
  --primary: #6366f1; /* Indigo */
  --secondary: #8b5cf6; /* Purple */
  --accent: #ec4899; /* Pink */
  --success: #10b981; /* Green */
  --error: #ef4444; /* Red */
}
```

### Layout

- **Dashboard**: Grid of feature cards
- **Pages**: Sidebar navigation + main content
- **Forms**: Card-based with clear labels
- **Feedback**: Toast notifications for actions

---

## 🚀 Development Timeline

### Day 1: Foundation (8 hours)

- **Morning** (4h): Setup + Wallet connection
- **Afternoon** (4h): Token operations page

### Day 2: Core Features (8 hours)

- **Morning** (4h): Presale interface
- **Afternoon** (4h): Staking dashboard

### Day 3: Advanced Features (8 hours)

- **Morning** (4h): DAO governance
- **Afternoon** (4h): Solana integration

**Total**: 24 hours (3 days)

---

## 📚 Resources

### Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Wagmi Docs](https://wagmi.sh/)
- [RainbowKit Docs](https://www.rainbowkit.com/docs)
- [Solana Wallet Adapter](https://github.com/solana-labs/wallet-adapter)
- [shadcn/ui](https://ui.shadcn.com/)

### Tutorials

- [Next.js + Web3](https://wagmi.sh/react/getting-started)
- [Solana dApp Tutorial](https://solana.com/developers/guides/getstarted/intro-to-native-rust)

---

## 🔧 Troubleshooting

### Common Issues

**Wallet won't connect**:

```bash
# Check RainbowKit is properly configured
# Verify WalletConnect project ID
```

**Contract calls fail**:

```bash
# Verify contract addresses in .env.local
# Check wallet has sufficient gas
# Ensure correct network (Sepolia)
```

**Build errors**:

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run dev
```

**Peer dependency warnings (React 19)**:

```bash
# Check for legacy React requirements
npm list react react-dom

# If warnings point to SDKs (e.g., @keystonehq/sdk) tied to React 16/17:
#   - either pin the app back to React 18.x (temporary)
#   - or replace/upgrade the dependency to a React >=18 compatible release

# Verify WalletConnect versions resolved across the tree
npm list @walletconnect/sign-client @walletconnect/universal-provider
```

**WalletConnect reliability notices**:

```bash
# Update direct dependencies to the latest 2.x release
npm install @walletconnect/sign-client@latest @walletconnect/universal-provider@latest

# If older versions remain via transitive deps, audit and bump those packages
# (e.g., @solana/wallet-adapter-walletconnect, @walletconnect/ethereum-provider)
```

---

## ✅ Next Steps

### Progress Checkpoint — Oct 31, 2025

- ✅ **Day 1 complete:** Wallet connection + Token operations flows implemented end-to-end
- ✅ Wallet layer scaffolded with RainbowKit (Sepolia) + Phantom (Devnet) including balance displays
- ✅ Dashboard shell in place (sidebar, stats, quick trade, wallet summary, transactions)
- ✅ Theming aligned with lavender palette & Nunito font, custom scrollbar + responsive sidebar
- ✅ Token operations page wired (transfer & burn forms, balance cards, history placeholder)
- ✅ **Day 2 AM:** Presale testing scaffolds (multi-payment tabs, referral + status cards)
- ✅ **Day 2 PM:** Staking dashboard placeholders (tiers, deposit/withdraw forms, rewards monitor)
- ✅ DAO governance + Solana Devnet pages scaffolded with checklists and contract call placeholders
- ⏳ Hook contract ABIs + data sources into new pages (presale, staking, DAO, Solana)

### Updated Next Steps

1. Wire contract reads/writes for Presale, Staking, DAO, and Solana flows (Week 2 focus)
2. Integrate Solana SPL operations + Anchor program logs (Devnet)
3. Align WalletConnect + React dependencies (upgrade transitive packages or pin React 18.x until compatible releases land)
4. Capture daily findings & iterate based on QA feedback
