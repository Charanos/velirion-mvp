# 🚀 Phase 2 UI Testing Guide

**Date**: November 2, 2025  
**Prepared by**: Cascade AI Assistant  
**Status**: Ready for Testing  
**Based on**: Phase 2 Optimizations Complete (All contracts integrated, dependencies resolved, environment guarded)

---

## 📋 Executive Summary

This comprehensive guide outlines the complete UI testing strategy for the Velirion Phase 2 application. All backend optimizations are complete, and the frontend is ready for end-to-end testing across all features.

### Prerequisites Checklist
- [ ] Environment variables configured (contracts, Solana mint, RPC URLs)
- [ ] Test wallets funded (Sepolia ETH, Devnet SOL, test USDC/USDT)
- [ ] Contracts deployed on Sepolia & Solana Devnet
- [ ] Application running (`npm run dev`)
- [ ] MetaMask connected to Sepolia
- [ ] Phantom connected to Devnet
- [ ] TypeScript compilation clean (`npx tsc --noEmit`)

### Testing Scope
- **10 Test Areas**: Wallet, Presale, Staking, Referral, DAO, Solana, Integration, Performance, Security, Documentation
- **Expected Duration**: 4-6 hours for full coverage
- **Success Criteria**: All flows functional, gas within benchmarks, no critical issues

---

## 1. 🏦 Wallet Connection Testing

**Goal**: Verify multi-wallet connectivity, balance displays, and network switching.

**Location**: Homepage (`/`)

### Test Steps
1. **Initial Load**
   - Visit `localhost:3000`
   - Verify wallet connection buttons visible
   - Check responsive design on mobile/desktop

2. **MetaMask Connection**
   - Click "Connect Wallet" → Select MetaMask
   - Switch to Sepolia network if prompted
   - Verify wallet address displayed
   - Check VLR token balance (should show 0 initially)
   - Confirm ETH balance display

3. **Phantom Connection**
   - Click "Connect Wallet" → Select Phantom
   - Switch to Devnet if prompted
   - Verify SOL balance display
   - Check SPL VLR balance (Devnet mint)

4. **Network Switching**
   - Switch MetaMask to Mainnet → Verify error handling
   - Switch back to Sepolia → Confirm reconnection
   - Switch Phantom to Mainnet → Verify error handling

5. **Balance Updates**
   - Send test ETH to wallet → Verify real-time update
   - Send test SOL to wallet → Verify real-time update

### Expected Results
- ✅ Balances update within 30 seconds
- ✅ No connection errors or crashes
- ✅ Responsive UI on all screen sizes

### Edge Cases
- [ ] Wallet not installed
- [ ] Wrong network selected
- [ ] Insufficient funds for gas
- [ ] Multiple wallet connections

---

## 2. 💰 Presale Flow Testing

**Goal**: Test complete token purchase lifecycle with vesting and referrals.

**Location**: `/presale`

### Phase Information Display
1. **Current Phase Stats**
   - Verify phase number (1-10)
   - Check price per token ($0.005 - $0.015)
   - Confirm tokens available (3M per phase)
   - Validate phase start/end times

2. **Purchase Forms**
   - **ETH Purchase**: Enter amount → Verify conversion to VLR
   - **USDC Purchase**: Approve USDC → Purchase with stablecoin
   - **USDT Purchase**: Approve USDT → Purchase with stablecoin
   - **Referral Integration**: Include referrer address

### Vesting & Claims
3. **Post-Purchase**
   - Verify transaction confirmation
   - Check vesting schedule (40% immediate, 30% Month 1, 30% Month 2)
   - Confirm claimable amount updates

4. **Token Claims**
   - Test partial claims
   - Verify vesting unlocks over time
   - Check gas usage (<80K)

### Referral Testing
5. **Referral Bonuses**
   - Purchase with valid referrer → Verify bonus applied
   - Check referrer stats update
   - Test tier progression (5%-12% bonuses)

### Purchase History
6. **Transaction Logs**
   - Verify all purchases listed
   - Check timestamps, amounts, payment methods
   - Confirm referrer tracking

### Edge Cases & Validation
- [ ] Amount below minimum (100 VLR)
- [ ] Amount above wallet balance
- [ ] Amount above max per wallet (500K VLR)
- [ ] Invalid referrer address
- [ ] Phase inactive/paused
- [ ] Network congestion

### Success Metrics
- ✅ Purchases complete within 30-60 seconds
- ✅ Gas usage: <180K for purchases
- ✅ Vesting calculations accurate
- ✅ Referral bonuses applied correctly

---

## 3. 🏆 Staking Flow Testing

**Goal**: Test all staking tiers, rewards calculation, and unstaking mechanics.

**Location**: `/staking`

### Stake Creation
1. **Tier Selection**
   - **Flexible**: 100+ VLR, 0 lock, 6% APR
   - **Medium**: 1000+ VLR, 90-180 days, 12-15% APR
   - **Long**: 5000+ VLR, 365 days, 20-22% APR, 2x voting
   - **Elite**: 250K+ VLR, 730 days, 30-32% APR, 2x voting

2. **Stake Submission**
   - Enter amount → Select tier → Choose lock duration
   - Verify minimum amount validation
   - Confirm APR display matches spec
   - Submit stake → Verify transaction

### Rewards Management
3. **Pending Rewards**
   - Check reward calculations (time-based)
   - Verify APR accuracy vs. expected
   - Test reward preview before claiming

4. **Reward Claims**
   - Claim rewards for individual stakes
   - Verify balance updates
   - Check gas usage (<100K)

### Unstaking & Renewal
5. **Flexible Unstaking**
   - Unstake immediately (no penalty)
   - Verify token return

6. **Locked Unstaking**
   - Test early withdrawal penalties (5%-10%)
   - Verify penalty calculations

7. **Stake Renewal**
   - Renew expired stakes for APR bonuses
   - Confirm new APR applied (Medium +3%, Long/Elite +2%)

### Global Stats
8. **Platform Metrics**
   - Total VLR staked
   - Number of active stakers
   - Total rewards distributed

### Edge Cases
- [ ] Insufficient VLR balance
- [ ] Invalid lock duration for tier
- [ ] Maximum stakes exceeded
- [ ] Stake amount below minimum
- [ ] Early unstaking calculations

### Success Metrics
- ✅ Stake creation: <170K gas
- ✅ APR calculations match spec (±0.1%)
- ✅ Penalties applied correctly
- ✅ Real-time reward updates

---

## 4. 👥 Referral System Testing

**Goal**: Test multi-tier referral bonuses, NFT progression, and reward claims.

**Location**: `/referral`

### Registration & Stats
1. **Referrer Registration**
   - Use referral link/code
   - Verify registration transaction
   - Check stats initialization

2. **Referral Dashboard**
   - View current tier (Starter/Bronze/Silver/Gold)
   - Check direct referrals count
   - Verify total earned/pending rewards

### Bonus Testing
3. **Purchase Bonuses**
   - Make purchase with referrer → Verify 5%-12% bonus
   - Check referrer receives bonus

4. **Staking Bonuses**
   - Stake tokens → Verify 2%-5% referrer bonus
   - Confirm bonus distribution

### Reward Claims
5. **Claim Process**
   - Claim pending referral rewards
   - Verify balance updates
   - Check gas usage

### Tier Progression
6. **NFT Minting**
   - Reach 10 referrals → Bronze NFT
   - Reach 25 referrals → Silver NFT
   - Reach 50 referrals → Gold NFT
   - Verify automatic minting

### Edge Cases
- [ ] Self-referral prevention
- [ ] Invalid referral codes
- [ ] Bonus calculation accuracy
- [ ] Multiple referrals from same user

### Success Metrics
- ✅ Bonuses applied instantly on transactions
- ✅ NFT minting automatic
- ✅ Tier progression accurate
- ✅ Reward claims <70K gas

---

## 5. 🏛️ DAO Governance Testing

**Goal**: Test proposal lifecycle from creation to execution.

**Location**: `/dao`

### Proposal Creation
1. **Submit Proposal**
   - Enter title, description, optional target/function
   - Verify 10K VLR burn for creation
   - Confirm proposal appears in list

2. **Proposal Details**
   - Check proposer address
   - Verify description formatting
   - Confirm voting period (7 days)
   - Check quorum requirement (100K VLR)

### Voting Process
3. **Cast Votes**
   - Vote For/Against/Abstain
   - Default burn: 100 VLR per vote
   - Verify voting power (1x or 2x based on stake tier)

4. **Vote Tracking**
   - Check individual vote receipts
   - Verify vote counts update
   - Confirm voter addresses listed

### Governance Actions
5. **Queue & Execute**
   - Queue passed proposals
   - Wait for timelock (2 days)
   - Execute proposals
   - Verify state changes

6. **Proposal Cancellation**
   - Cancel failed proposals
   - Verify cancellation logic

### Voting Power
7. **Multiplier Verification**
   - Flexible/Medium: 1x voting power
   - Long/Elite: 2x voting power
   - Confirm calculations based on stake amounts

### Edge Cases
- [ ] Insufficient VLR for proposal creation
- [ ] Voting after deadline
- [ ] Quorum not reached
- [ ] Invalid proposal parameters
- [ ] Emergency cancellation

### Success Metrics
- ✅ Proposal creation: <200K gas
- ✅ Voting: <120K gas
- ✅ Quorum calculations accurate
- ✅ Voting power multipliers correct

---

## 6. 🌐 Solana Operations Testing

**Goal**: Test SPL token operations and auto-burn mechanics.

**Location**: `/solana`

### Balance & Display
1. **Wallet Balances**
   - Verify SOL balance
   - Check SPL VLR balance (Devnet mint)
   - Confirm real-time updates

### Token Transfers
2. **SPL Transfers**
   - Enter recipient address
   - Input transfer amount
   - Verify transaction submission
   - Confirm 0.5% auto-burn applied

3. **Transfer History**
   - Check transaction logs
   - Verify burn amounts deducted
   - Confirm recipient receives correct amount

### Airdrop Testing
4. **SOL Airdrops**
   - Request Devnet SOL
   - Verify balance updates
   - Check transaction confirmation

### Edge Cases
- [ ] Insufficient SPL balance
- [ ] Invalid recipient address
- [ ] Network congestion delays
- [ ] Burn calculation accuracy

### Success Metrics
- ✅ Transfers complete within 30 seconds
- ✅ 0.5% burn applied correctly
- ✅ Balances update immediately

---

## 7. 🔗 Cross-Feature Integration Testing

**Goal**: Test end-to-end user journeys across multiple features.

### User Journey 1: New User Onboarding
1. Connect wallets (MetaMask + Phantom)
2. Visit presale → Purchase tokens with referral
3. Stake purchased tokens
4. Check referral bonuses earned
5. Vote in existing DAO proposals

### User Journey 2: Power User Flow
1. Stake large amount (Elite tier)
2. Verify 2x voting power
3. Create DAO proposal (burn 10K VLR)
4. Vote on own proposal
5. Refer friends → Earn bonuses + NFTs

### User Journey 3: Multi-Chain Operations
1. Ethereum: Presale purchase + Staking
2. Solana: SPL transfers with burns
3. Cross-check balances across chains
4. Use referral system on both chains

### Integration Edge Cases
- [ ] Balance sync between features
- [ ] Referral bonuses across purchases/stakes
- [ ] Voting power from staked tokens
- [ ] Transaction sequencing

### Success Metrics
- ✅ Seamless flow between features
- ✅ Data consistency across pages
- ✅ Real-time balance updates

---

## 8. ⚡ Performance & Error Testing

**Goal**: Ensure application stability under various conditions.

### Load Testing
1. **Rapid Transactions**
   - Multiple presale purchases in sequence
   - Bulk staking operations
   - Continuous DAO voting

2. **Concurrent Users**
   - Multiple browser tabs
   - Different wallet addresses
   - Simultaneous operations

### Error Handling
3. **Network Failures**
   - Disconnect internet during transaction
   - Switch networks mid-operation
   - RPC endpoint failures

4. **User Errors**
   - Invalid addresses
   - Insufficient balances
   - Wrong network selections

### Gas Optimization
5. **Benchmark Comparison**
   - Compare actual gas vs. Phase 2 specs
   - Token transfer: <60K gas
   - Presale purchase: <180K gas
   - Stake creation: <170K gas
   - Vote: <120K gas

### Mobile Testing
6. **Responsive Design**
   - iOS Safari + MetaMask mobile
   - Android Chrome + Phantom
   - Touch interactions
   - Screen size adaptations

### Success Metrics
- ✅ No crashes under load
- ✅ Clear error messages
- ✅ Gas within 10% of benchmarks
- ✅ Mobile UI functional

---

## 9. 🔒 Security Testing

**Goal**: Verify application security and privacy protections.

### Wallet Security
1. **Private Key Protection**
   - No private keys in localStorage/console
   - Secure wallet connections only
   - No sensitive data logging

2. **Transaction Security**
   - Verify contract addresses
   - Check transaction data accuracy
   - Confirm signature requests

### Input Validation
3. **Data Sanitization**
   - Address format validation
   - Amount range checks
   - SQL injection prevention (if any)

4. **Access Controls**
   - Owner-only functions protected
   - Multi-sig requirements (future)
   - Emergency pause functionality

### Operational Security
5. **Environment Security**
   - No hardcoded secrets
   - Environment variable usage
   - Secure API endpoints

### Success Metrics
- ✅ No security vulnerabilities found
- ✅ Input validation prevents attacks
- ✅ Private data protected

---

## 10. 📊 Testing Documentation & Reporting

**Goal**: Maintain comprehensive test records and bug tracking.

### Test Documentation
1. **Pre-Test Setup**
   - Environment configuration
   - Test data preparation
   - Wallet funding status

2. **Test Execution Logs**
   - Step-by-step screenshots/videos
   - Transaction hashes
   - Gas usage records
   - Error messages captured

### Bug Reporting Template
```
**Test Case**: [Feature Name]
**Steps to Reproduce**:
1. [Step 1]
2. [Step 2]
3. [Expected Result]: [Description]
4. [Actual Result]: [Description]

**Environment**:
- Browser: [Chrome/Firefox/etc]
- Wallet: [MetaMask/Phantom]
- Network: [Sepolia/Devnet]
- Device: [Desktop/Mobile]

**Screenshots/Videos**: [Links]

**Severity**: [Critical/High/Medium/Low]
**Priority**: [High/Medium/Low]
```

### Success Criteria Checklist
- [ ] All 10 test areas completed
- [ ] Zero critical bugs found
- [ ] Gas usage within benchmarks
- [ ] UI responsive on all devices
- [ ] Error handling user-friendly
- [ ] Security checks passed
- [ ] Performance acceptable
- [ ] Documentation complete

### Post-Test Actions
1. **Bug Fixes**: Address critical issues immediately
2. **Performance Tuning**: Optimize gas usage if needed
3. **UI Polish**: Fix responsive design issues
4. **Documentation Updates**: Update guides with findings
5. **Re-testing**: Verify fixes don't break other features

---

## 🛠️ Testing Tools & Resources

### Required Tools
- **MetaMask**: Ethereum wallet testing
- **Phantom**: Solana wallet testing
- **Browser DevTools**: Network monitoring, console logs
- **Etherscan/Solscan**: Transaction verification
- **Hardhat Console**: Contract state inspection
- **Screen Recording Software**: Bug reproduction

### Test Data
- **Sepolia Testnet**:
  - ETH for gas
  - Test USDC/USDT tokens
  - VLR token balance
- **Solana Devnet**:
  - SOL for gas
  - SPL VLR tokens
  - Airdrop access

### Support Resources
- **Phase 2 Technical Specs**: Contract details and gas benchmarks
- **Optimization Tracker**: Implementation status and known issues
- **Testing UI Quick Start**: Initial setup guide
- **Contract ABIs**: Function signatures and parameters

---

## 📈 Expected Timeline

| Time Slot | Test Area | Duration | Status |
|-----------|-----------|----------|--------|
| 9:00-9:30 | Setup & Wallet Connection | 30min | ⏳ |
| 9:30-10:30 | Presale Flow | 1hr | ⏳ |
| 10:30-11:30 | Staking Operations | 1hr | ⏳ |
| 11:30-12:00 | Referral System | 30min | ⏳ |
| 12:00-13:00 | DAO Governance | 1hr | ⏳ |
| 13:00-13:30 | Solana Operations | 30min | ⏳ |
| 13:30-14:00 | Integration Testing | 30min | ⏳ |
| 14:00-14:30 | Performance & Security | 30min | ⏳ |
| 14:30-15:00 | Documentation & Reporting | 30min | ⏳ |

**Total Estimated Time**: 6 hours  
**Breaks**: 15min every 2 hours  
**Team**: 1-2 testers recommended

---

**Ready for UI Testing!** 🚀  
*All Phase 2 optimizations are complete. The application is production-ready for comprehensive testing.*
