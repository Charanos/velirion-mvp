# Velirion Web3 App Implementation Guide

A practical, end-to-end guide to build and launch the full-stack Velirion dApp using Next.js, TailwindCSS, shadcn/ui, MongoDB, Three.js, and custom toasts. This consolidates the existing testing UI into a production-grade landing site plus an authenticated-like dashboard experience gated by wallet role (admin vs user).

---

## High-level Architecture

- Frontend: Next.js App Router, TypeScript, TailwindCSS v4, shadcn-style UI components, RainbowKit + Wagmi (viem) for EVM, Solana wallet adapters for SPL demo.
- Contracts: VLR ERC-20, Presale V2, Referral, Staking, DAO, Timelock, Treasury (already implemented).
- Data: MongoDB (Atlas). We store client-side action receipts (e.g., transactions) and optionally index on-chain events.
- UX: Landing page for marketing, separate dashboard for all interactions.
- Toasts: `sonner` with a small wrapper for consistent styles and error handling.
- Animations: Three.js for lightweight hero background/scene on landing.

---

## Folder Structure (final)

- `client/app/`
  - `/page.tsx` — Marketing landing page (hero + CTAs)
  - `/dashboard/page.tsx` — Main dashboard index
  - `/dashboard/token/page.tsx` — Token actions
  - `/dashboard/presale/page.tsx` — Presale actions
  - `/dashboard/staking/page.tsx` — Staking actions
  - `/dashboard/dao/page.tsx` — DAO actions
  - `/dashboard/transactions/page.tsx` — Tx history
  - `/api/*` — API routes (Mongo-backed endpoints)
- `client/components/` — Reusable UI & domain components (dashboard UI lives here)
- `client/lib/` — hooks, configs (abis, contracts, wagmi), db, stores, utils
- `docs/` — project docs (architecture, deployment, integration)
- `contracts/` — solidity code (already complete)

Status: Implemented the `/dashboard` route and updated the sidebar links to point to it.

---

## Environment Configuration

Create `client/.env.local` with the following keys (values omitted here):

- NEXT_PUBLIC_TOKEN_ADDRESS
- NEXT_PUBLIC_PRESALE_ADDRESS
- NEXT_PUBLIC_REFERRAL_ADDRESS
- NEXT_PUBLIC_STAKING_ADDRESS
- NEXT_PUBLIC_DAO_ADDRESS
- NEXT_PUBLIC_USDC_ADDRESS
- NEXT_PUBLIC_USDT_ADDRESS
- NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
- NEXT_PUBLIC_SOLANA_PROGRAM_ID (optional)
- NEXT_PUBLIC_SOLANA_MINT (optional)
- MONGODB_URI (server-only; do not expose publicly)

Notes:
- EVM chain is Sepolia in `lib/config/wagmi.ts`.
- Contract ABIs are imported from `client/lib/config/abis`.
- Contract addresses are centralized in `client/lib/config/contracts.ts` and driven by `NEXT_PUBLIC_*` envs.

---

## UI Stack

- Tailwind v4 is configured with OKLCH CSS variables and custom fonts in `tailwind.config.ts`.
- shadcn/ui-style components live under `client/components/ui`.
- Toasts via `sonner` are globally mounted in `client/app/layout.tsx` through `Toaster` and wrapped via `AppProviders`.

Toast conventions:
- Success: transaction confirmed, data loaded
- Warning: wrong network, risky action
- Error: reverts, user rejection, provider errors

Usage example:
```tsx
import { toast } from "sonner";

function doThing() {
  try {
    // ...
    toast.success("Done", { description: "Your action was successful." });
  } catch (e:any) {
    toast.error("Failed", { description: e.message ?? "Unknown error" });
  }
}
```

---

## Wallet & Chain Configuration

- Wagmi + RainbowKit configured in `client/lib/config/wagmi.ts` (Sepolia).
- Providers and error handling in `client/lib/config/providers.tsx` (global error mapping → toasts).
- EVM hooks use `useReadContract`, `useWriteContract`, and `waitForTransactionReceipt` from wagmi/viem.

Solana (optional demo):
- Providers in `lib/config/solana-providers.tsx` and actions in hooks.

---

## Data Layer (MongoDB)

- Connection: `client/lib/db/mongodb.ts` uses a connection cache across HMR.
- Model: `client/lib/db/models/Transaction.ts` describes user transaction metadata.

Recommended API routes:
- `POST /api/transactions` — upsert or insert a transaction
- `GET /api/transactions?wallet=0x...` — list transactions for a wallet

Example route shape:
```ts
// app/api/transactions/route.ts
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db/mongodb";
import Transaction from "@/lib/db/models/Transaction";

export async function GET(req: NextRequest) {
  const wallet = req.nextUrl.searchParams.get("wallet");
  if (!wallet) return NextResponse.json({ error: "wallet required" }, { status: 400 });
  await connectDB();
  const data = await Transaction.find({ walletAddress: wallet }).sort({ timestamp: -1 }).limit(200);
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const payload = await req.json();
  await connectDB();
  await Transaction.findOneAndUpdate({ hash: payload.hash }, payload, { upsert: true });
  return NextResponse.json({ ok: true });
}
```

---

## Landing Page (Marketing)

- Implemented a minimal landing at `/` with CTAs to `/dashboard` and `/dashboard/presale`.
- Next steps:
  - Add Three.js hero (see below)
  - Sections: Features, Tokenomics (from README/docs), Roadmap, Team, Links (Etherscan, Docs)
  - SEO: `metadata` in `app/layout.tsx` and Open Graph tags

### Three.js Setup (optional but recommended)
Install:
```bash
npm i three @react-three/fiber @react-three/drei
```

Example hero background component:
```tsx
"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} />
        <mesh>
          <icosahedronGeometry args={[2, 1]} />
          <meshStandardMaterial color="#8b5cf6" wireframe />
        </mesh>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}
```
Use it in `app/page.tsx` as a background layer.

---

## Dashboard

- Route: `/dashboard` (implemented). Sidebar links now target `/dashboard/*` routes.
- Composition: Pages use `PageShell` + domain components in `components/dashboard`.

Pages:
- Overview: Stat cards, wallet summary, quick trade card, monthly volume, latest transactions
- Token: Transfer/Burn forms
- Presale: Phase info, buy with ETH/USDT/USDC, vesting claim
- Staking: Stake, claim, renew, unstake
- DAO: Propose, vote, queue/execute via timelock
- Transactions: History via Mongo API

Redirects (optional): set 301 from `/token`, `/presale`, etc. → `/dashboard/...` once adoption is complete.

---

## Contract Integration Pattern

- Centralized addresses/ABIs in `lib/config/contracts.ts` and `lib/config/abis`.
- Hooks per domain in `lib/hooks/*` (already present) for reads/writes.
- Always gate writes behind wallet connection and validation (amounts, addresses, tier enums).

Admin gating:
- Determine on-chain owner via `owner()` (Ownable) or set `NEXT_PUBLIC_OWNER_ADDRESS` and compare with `useAccount().address`.
- Show admin-only actions (pause/unpause, withdraw, setEthUsdPrice, authorize contracts) only if connected wallet is owner.

Example admin check:
```tsx
import { useAccount } from "wagmi";
const isAdmin = account.address?.toLowerCase() === process.env.NEXT_PUBLIC_OWNER_ADDRESS?.toLowerCase();
```

---

## Error Handling & Toasts

- Central error mapping in `AppProviders`.
- For each mutate action:
  - Add to local transaction store
  - Await confirmation
  - Update status + toast success or failure
- Map common errors: user rejected, wrong network, insufficient funds.

---

## Security & Compliance

- Never log private keys or Mongo connection strings.
- Keep `MONGODB_URI` server-side only; do not prefix with `NEXT_PUBLIC_`.
- Validate/clean inputs in API routes.
- Use block explorer links in UI for transparency.

---

## Deployment

- Frontend: Vercel (recommended). Set env vars in Vercel dashboard.
- Chains: Sepolia RPC via Infura/Alchemy URLs configured in wallet.
- MongoDB: Atlas cluster, IP allowlist or Vercel integration.

Commands:
```bash
# from client/
npm run build
npm start
```

---

## Roadmap / Action Items

1. Finalize landing page sections and add Three.js hero.
2. Implement admin-only controls per contract (guarded buttons in dashboard).
3. Add `/api/transactions` endpoints (see above) and wire `TransactionSyncProvider` if needed.
4. Optional: Redirect legacy routes (`/token`, `/presale`, …) → `/dashboard/...`.
5. Optional: Add E2E smoke tests for key flows (connect wallet, buy, claim, stake, vote).

---

## Reference

- Smart contracts and tokenomics: README + docs files.
- Frontend glue code: `client/lib/hooks/*`, `client/lib/config/*`.
- UI components: `client/components/*`.
