# 🎯 Velirion Token Metadata - Comprehensive Fix Guide

**Issue**: Token deployed without metadata (name/symbol not showing in wallets)  
**Status**: Multiple approaches attempted, refining instruction format  
**Priority**: HIGH - Affects user experience

---

## 🔍 Current Status

✅ **Token is functional** - All operations work  
❌ **Missing metadata** - Shows as mint address in wallets  
❌ **Instruction format issues** - Metaplex program rejects data  

---

## 🛠️ Multiple Fix Approaches

### Approach 1: Refined Instruction Format (Current)

```bash
# Copy and run the final script
cp /mnt/e/Charanos/Documents/Andishi\ Software\ LTD/Docs/Clients/velirion-sc/solana/scripts/add-metadata-final.js ~/velirion-sc/solana/scripts/
npm run add-metadata
```

### Approach 2: Manual CLI Commands (Backup)

If the script fails, use these manual commands:

```bash
# 1. Check current token
spl-token display CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM --url devnet

# 2. Try to create metadata account manually (if available)
# Note: spl-token CLI v5.3.0 doesn't have create-metadata command

# 3. Alternative: Use a working metadata tool
```

### Approach 3: Use Metaplex CLI (Alternative)

```bash
# Install Metaplex CLI
npm install -g @metaplex-foundation/cli

# Try to create metadata
metaplex create-metadata \
  --mint CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM \
  --name "Velirion" \
  --symbol "VLR" \
  --uri "https://raw.githubusercontent.com/velirion/metadata/main/token-metadata.json" \
  --network devnet
```

### Approach 4: SPL Token-2022 (Future)

For future deployments, consider using SPL Token-2022 which has built-in metadata:

```bash
# Create token with metadata from start
spl-token create-token --program-2022 --metadata-name "Velirion" --metadata-symbol "VLR" --url devnet
```

---

## 📊 Instruction Data Format Analysis

The Metaplex `CreateMetadataAccountV3` instruction requires exact data format:

```
Discriminator: [33, 0, 0, 0]
Data structure:
- name: String (4-byte len + utf8 bytes)
- symbol: String (4-byte len + utf8 bytes)  
- uri: String (4-byte len + utf8 bytes)
- sellerFeeBasisPoints: u16 (2 bytes)
- creators: Option<Vec<Creator>> (1 byte for None)
- collection: Option<Collection> (1 byte for None)
- uses: Option<Uses> (1 byte for None)
```

**Current script uses this exact format** but Metaplex program still rejects it.

---

## 🔧 Debug Steps

### Step 1: Verify Prerequisites

```bash
# Check SOL balance
solana balance --url devnet

# Check wallet
solana address --url devnet

# Check token exists
spl-token display CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM --url devnet
```

### Step 2: Test Instruction Data

```bash
# Run with debug logging
DEBUG=* npm run add-metadata
```

### Step 3: Check Program Logs

```bash
# Get recent program logs
solana logs metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s --url devnet
```

---

## 🎯 Expected Outcome

After successful metadata addition:

### ✅ In Wallets
- **Phantom**: "Velirion (VLR)" 
- **Solflare**: "Velirion (VLR)"
- **Shows logo** from metadata URI

### ✅ In Explorers  
- **Solana Explorer**: Name, symbol, description
- **Solscan**: Full metadata display

### ✅ In dApps
- **Jupiter**: Recognized as VLR token
- **Raydium**: Shows proper name/symbol
- **DEXs**: Tradable with correct info

---

## 📝 Manual Metadata Addition (Last Resort)

If all automated approaches fail, we can manually create the metadata account:

```bash
# 1. Calculate metadata PDA
# metadata = findProgramAddress([b"metadata", METADATA_PROGRAM_ID, mint], METADATA_PROGRAM_ID)

# 2. Create the account with exact data structure
# 3. Fund it with 0.01 SOL
```

---

## 🚀 Next Steps

1. **Run the final script** (currently being tested)
2. **If fails**: Try Metaplex CLI approach  
3. **If still fails**: Document as known limitation, add metadata in v2
4. **Success**: Update all deployment docs

---

## 💡 Important Notes

- **Token functionality is unaffected** - only display issue
- **Metadata can be added later** - doesn't require redeployment  
- **Cost**: ~0.01 SOL one-time fee
- **Time**: May take 5-10 minutes to appear in wallets

---

## 📊 Success Metrics

✅ **Script runs without errors**  
✅ **Transaction confirmed on devnet**  
✅ **Metadata PDA created**  
✅ **Token shows "Velirion (VLR)" in Phantom**  
✅ **Explorer displays name/symbol**

---

**Let's run the final script and see if this refined approach works!** 🚀

---

## 🔗 References

- [Metaplex Token Metadata Docs](https://docs.metaplex.com/)
- [SPL Token CLI](https://spl.solana.com/token)
- [CreateMetadataAccountV3 Format](https://github.com/metaplex-foundation/mpl-token-metadata/blob/main/programs/token-metadata/program/src/instruction.rs)
