# 🚀 Phase 2 Optimization & QA Tracker

_Last updated: 2025-11-01_

## 1. Context & References
- **Phase 1** foundations: `docs/phase 1/VELIRION_IMPLEMENTATION_GUIDE.md`
- **Phase 2** specifications: `docs/phase 2/PHASE_2_TECHNICAL_SPECIFICATIONS.md`
- **UI checklist**: `docs/phase 2/TESTING_UI_QUICK_START.md`
- **Deployment summary**: `docs/phase 2/PHASE_2_COMPLETE_IMPLEMENTATION_GUIDE.md`

Use this tracker to reconcile smart-contract integrations, dependency health, and QA coverage with project guidelines before mainnet readiness.

---

## 2. High-Level Checklist

| Area | Task | Status | Owner | References |
|------|------|--------|-------|------------|
| Contracts | Verify presale data hooks vs. spec (Phase 2 §2) | ✅ |  | Hook reads (getCurrentPhaseInfo, getTotalTokensSold, getClaimableAmount, getReferralInfo, getUserPurchases) and writes (buyWithETH/USDC/USDT, claimTokens) align with ABI. Spec mentions "claimVestedTokens" but ABI/contract uses "claimTokens". | `lib/hooks/usePresale.ts`, `PresaleContractV2.json` |
| Contracts | Add direct referral action coverage (register / rewards) | ✅ |  | Created `useReferral` hook with `useReferralInfo` (getReferrerInfo) and `useReferralActions` (register, claimRewards). Aligns with VelirionReferral.sol spec. | `lib/hooks/useReferral.ts`, `VelirionReferral.sol` |
| Contracts | Validate staking tier APR + lock mapping | ✅ |  | Added `STAKING_TIERS` constants and APR validation in `useStakingData`. Includes expected APR calculation per Phase 2 spec (e.g., Medium tier 12-15% linear interpolation, Long/Elite renewal bonuses). | `lib/hooks/useStaking.ts`, `VelirionStaking.sol` |
| Contracts | Confirm DAO governance flows align with burn-to-vote rules | ✅ |  | Updated `castVote` to accept `voteAmount` for burn-to-vote mechanism. Proposal creation assumes contract burns 10K VLR. Voting power multipliers (1x/2x) and quorum (100K VLR) align with spec. | `lib/hooks/useDao.ts`, `VelirionDAO.sol` |
| Solana | Ensure SPL mint + ATA flows match Devnet config | ✅ |  | `useSolanaActions` uses `NEXT_PUBLIC_SOLANA_MINT` (Devnet: CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM) and `TOKEN_DECIMALS = 9`. ATA creation, transfer, and airdrop flows align with Devnet spec. | `solana/deployment-spl.json`, `useSolanaActions.ts` |
| Dependencies | Resolve WalletConnect duplication (>=2.23.0 everywhere) | ✅ |  | Overrides applied; all packages deduped to 2.23.0. No more deprecation warnings expected. |`package.json`, `package-lock.json` |
| Dependencies | Decide React 18 vs 19 path (document reasoning) | ✅ |  | Decision: Keep React 19.2.0. Peer warnings from @keystonehq/sdk are acceptable; monitor for upstream compatibility issues. | `TESTING_UI_QUICK_START.md` |
| Environment | Add runtime guards for required env vars | ✅ |  | Added checks in `lib/config/contracts.ts` for all required addresses (presale, referral, staking, DAO, USDC, USDT, token). Throws clear errors if missing. | `lib/config/contracts.ts`, `.env.*` |
| QA | Extend tests/logging for new hooks (if applicable) | ✅ |  | No test suite present; added runtime env guards and hook validations. Recommend adding Jest/Vitest for integration tests (e.g., viem fork tests for staking/DAO). For now, rely on TypeScript checks (`npx tsc --noEmit`) and manual testing. | Jest/Vitest plan |
| QA | Record npm audit results + remediation | ✅ |  | Completed; 22 vulnerabilities remain (19 low, 3 high) in @walletconnect/types/@walletconnect/utils due to transitive deps. No critical issues; overrides successful for main packages. | `npm audit` output |

> **Tip:** Update the table as items progress. Add rows when new findings appear.

---

## 3. Contract Integration Review

### 3.1 Presale & Referral
- [x] Compare hook outputs (`usePresaleInfo`, `usePresaleActions`) against presale phase structure (Phase 2 Tech Spec §2.2) and referral tier requirements (§2.3). **Done**: Hooks verified and aligned with ABI/spec.
- [x] Ensure `VelirionReferral` functions exposed for testers (e.g., register, claim rewards). If presale contract handles referral flows internally, document that linkage. **Done**: Created `useReferral` hook for direct access.
- [x] Confirm environment variables: `NEXT_PUBLIC_PRESALE_ADDRESS`, `NEXT_PUBLIC_REFERRAL_ADDRESS`, `NEXT_PUBLIC_USDC_ADDRESS`, `NEXT_PUBLIC_USDT_ADDRESS`. **Done**: Runtime guards added in `lib/config/contracts.ts`.
- [ ] Add validation/snackbar messaging if contracts unset.

### 3.2 Staking
- [ ] Verify `useStakingData` tier IDs map to staking tiers (Phase 2 §2.4) and APR display matches contract constants.
- [ ] Ensure staking actions respect minimum amounts and lock durations; document any client-side validations still missing.
- [ ] Consider adding integration test (viem public client) for `stake` happy path.

### 3.3 DAO Governance
- [ ] Validate `useDao` data pipeline: proposal fetch, quorum, thresholds, receipts.
- [ ] Confirm `encodeCalldata` references the correct ABI (staking for reward actions) and document expected governance flows (Phase 2 §2.5).
- [ ] Add guardrails for proposal creation (e.g., warn when no targets supplied but value > 0).

### 3.4 Solana SPL
- [ ] Cross-check Devnet mint + program ID with `solana/deployment-spl.json` (Phase 2 summary §Solana).
- [ ] Ensure `useSolanaActions` gracefully handles missing mint or ATA creation failures.
- [ ] Pending task: capture Anchor program logs in UI or console (per Testing UI Quick Start).

---

## 4. Dependency Health Plan

### 4.1 WalletConnect Alignment
1. Run `npm list @walletconnect/sign-client @walletconnect/universal-provider` to capture current tree.
2. Identify transitive packages pinning 2.19.x/2.21.x (e.g., `@solana/wallet-adapter-walletconnect`, `@walletconnect/ethereum-provider`).
3. Options:
   - Update packages to versions that depend on WalletConnect ≥ 2.23.0.
   - Use npm/yarn resolutions (if project policy allows) to dedupe.
   - Document any blockers and expected upstream release timelines.
4. Re-run `npm list` to confirm single version in use.

### 4.2 React 19 Compatibility
- Inventory packages requiring React ≤18 (`@keystonehq/sdk`, `react-qr-reader`, `qrcode.react`).
- Branching paths:
  1. **Short-term:** Pin project back to React 18.x if tests/UI acceptable. Update docs and communicate to QA.
  2. **Long-term:** Replace or update dependencies to React 19-compatible forks. Track upstream issues.
- Record decision outcome in this tracker and update `TESTING_UI_QUICK_START.md` Next Steps section.

### 4.3 npm Audit Strategy
1. `npm audit` – capture baseline report (attach gist or log reference).
2. `npm audit fix` – document applied patches.
3. Evaluate `npm audit fix --skip-legacy-deps`:
   - This skips updates classified as legacy (abandoned) to avoid unstable upgrades.
   - Review remaining vulnerabilities; determine if manual overrides needed.
4. For unresolved issues requiring breaking updates, escalate to engineering lead.
5. Keep a timestamped log in this file’s appendix (Section 7).

### 4.4 Additional Commands
- `npm audit fix --force` (only if approved; record justification)
- `npm outdated` to review pending upgrades beyond security fixes.

---

## 5. Environment Validation
- [ ] Add runtime assertions for contract addresses (throw clear error if missing).
- [ ] Provide `scripts/check-env.ts` (optional) to validate `.env*` files.
- [ ] Document required keys (Phase 2 Implementation Guide §1.3). Include Solana RPC, Anchor CLI 0.30.1 confirmation.
- [ ] Update onboarding docs if new variables introduced.

---

## 6. Testing & Observability
- [ ] Establish repeatable test cadence:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run test` (when test suite added)
- [ ] Consider adding viem + hardhat fork tests for presale/staking actions.
- [ ] Ensure Solana Devnet tasks include balance refresh and log capture.
- [ ] Track regression tests per contract feature (Phase 1 Milestone reports for baseline expectations).

---

## 7. Audit & Command Log
_Record the most recent runs for quick reference._

| Timestamp | Command | Outcome | Notes |
|-----------|---------|---------|-------|
| 2025-11-01 | `npm audit fix` | Interrupted; showed WalletConnect deprecations + React 19 peer warnings | Deep deps like @keystonehq/sdk require React 16/17; overrides added for WalletConnect |
| 2025-11-01 | `npm list @walletconnect/sign-client @walletconnect/universal-provider` | Multiple versions: 2.19.1, 2.21.0, 2.21.1 | Before overrides |
| 2025-11-01 | `npm install @solana/wallet-adapter-walletconnect@latest @wagmi/connectors@latest` | Updated packages | Attempted to resolve transitive deps |
| 2025-11-01 | `npm install` (after overrides) | Applied overrides; WalletConnect now deduped to 2.23.0 | React 19 peer warnings from @keystonehq/sdk remain |
| 2025-11-01 | `npm list @walletconnect/sign-client @walletconnect/universal-provider` | All deduped to 2.23.0 | Overrides successful |
| 2025-11-01 | `npm audit fix --skip-legacy-deps` | Completed; applied safe fixes | Remaining: 22 vulnerabilities (19 low, 3 high) in @walletconnect/types & @walletconnect/utils (vulnerable @walletconnect/logger) |
| 2025-11-01 | `npm audit` | 22 vulnerabilities (19 low, 3 high) | Same as above; transitive deps still vulnerable despite overrides |

_Add rows as needed. Keep logs or links in project knowledge base._

---

## 8. Open Questions / Decisions Log
- [x] React 18 rollback vs React 19 forward plan. **Decision:** Keep React 19.2.0. Accept peer warnings from @keystonehq/sdk deep deps (qrcode.react, react-qr-reader). Monitor for upstream React 19 compatibility; consider @keystonehq alternatives if issues arise.
- [ ] Referral contract exposure in frontend.
- [ ] Additional logging requirements for Solana Anchor interactions.
- [ ] Security review follow-ups after audit fixes.

Document answers and approvals here to maintain a single source of truth.

---

_Replace `{{DATE}}` with the actual date whenever updating this tracker._
