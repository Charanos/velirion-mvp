# 🏷️ Adding Metadata to Velirion SPL Token

**Issue**: Token deployed without name, symbol, or metadata  
**Solution**: Add metadata using Metaplex Token Metadata program  
**Status**: Action Required

---

## 📋 Current Situation

Your SPL token is deployed but lacks metadata:
- ❌ No token name
- ❌ No token symbol  
- ❌ No token logo/URI
- ✅ Mint address exists: `CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM`

---

## 🎯 Two Solutions

### Option 1: Add Metadata to Existing Token (Recommended)
Use Metaplex Token Metadata program to add metadata to the existing mint.

### Option 2: Redeploy with Token-2022
Use SPL Token-2022 with built-in metadata extension (requires new mint).

---

## ✅ Solution 1: Add Metaplex Metadata (Recommended)

### Step 1: Install Metaplex SDK

```bash
cd ~/velirion-sc/solana
npm install @metaplex-foundation/mpl-token-metadata @metaplex-foundation/umi @metaplex-foundation/umi-bundle-defaults
```

### Step 2: Create Metadata Script

Create `solana/scripts/add-metadata.js`:

```javascript
const { Connection, PublicKey, Keypair } = require('@solana/web3.js');
const { 
  createCreateMetadataAccountV3Instruction,
  PROGRAM_ID as TOKEN_METADATA_PROGRAM_ID 
} = require('@metaplex-foundation/mpl-token-metadata');
const fs = require('fs');

// Configuration
const RPC_URL = 'https://api.devnet.solana.com';
const MINT_ADDRESS = 'CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM';
const WALLET_PATH = process.env.HOME + '/.config/solana/id.json';

// Token Metadata
const TOKEN_NAME = 'Velirion';
const TOKEN_SYMBOL = 'VLR';
const TOKEN_URI = 'https://raw.githubusercontent.com/your-org/velirion/main/metadata.json'; // Update this

async function addMetadata() {
  console.log('🏷️  Adding metadata to Velirion SPL Token...\n');

  // Load wallet
  const walletKeypair = Keypair.fromSecretKey(
    new Uint8Array(JSON.parse(fs.readFileSync(WALLET_PATH, 'utf-8')))
  );
  console.log('Wallet:', walletKeypair.publicKey.toString());

  // Connect to Solana
  const connection = new Connection(RPC_URL, 'confirmed');

  // Mint public key
  const mint = new PublicKey(MINT_ADDRESS);

  // Derive metadata PDA
  const [metadataPDA] = PublicKey.findProgramAddressSync(
    [
      Buffer.from('metadata'),
      TOKEN_METADATA_PROGRAM_ID.toBuffer(),
      mint.toBuffer(),
    ],
    TOKEN_METADATA_PROGRAM_ID
  );

  console.log('Metadata PDA:', metadataPDA.toString());

  // Check if metadata already exists
  const metadataAccount = await connection.getAccountInfo(metadataPDA);
  if (metadataAccount) {
    console.log('⚠️  Metadata already exists for this token!');
    console.log('Metadata Address:', metadataPDA.toString());
    return;
  }

  // Create metadata instruction
  const metadataData = {
    name: TOKEN_NAME,
    symbol: TOKEN_SYMBOL,
    uri: TOKEN_URI,
    sellerFeeBasisPoints: 0,
    creators: null,
    collection: null,
    uses: null,
  };

  const instruction = createCreateMetadataAccountV3Instruction(
    {
      metadata: metadataPDA,
      mint: mint,
      mintAuthority: walletKeypair.publicKey,
      payer: walletKeypair.publicKey,
      updateAuthority: walletKeypair.publicKey,
    },
    {
      createMetadataAccountArgsV3: {
        data: metadataData,
        isMutable: true,
        collectionDetails: null,
      },
    }
  );

  // Send transaction
  const transaction = new Transaction().add(instruction);
  
  console.log('\n📤 Sending transaction...');
  const signature = await sendAndConfirmTransaction(
    connection,
    transaction,
    [walletKeypair]
  );

  console.log('\n✅ Metadata added successfully!');
  console.log('Transaction:', signature);
  console.log('Metadata Address:', metadataPDA.toString());
  console.log('\n🔗 View on Explorer:');
  console.log(`https://explorer.solana.com/address/${MINT_ADDRESS}?cluster=devnet`);
  console.log(`https://explorer.solana.com/address/${metadataPDA.toString()}?cluster=devnet`);

  // Update deployment file
  const deploymentPath = './deployment-spl.json';
  const deployment = JSON.parse(fs.readFileSync(deploymentPath, 'utf-8'));
  deployment.metadata = {
    name: TOKEN_NAME,
    symbol: TOKEN_SYMBOL,
    uri: TOKEN_URI,
    metadataAddress: metadataPDA.toString(),
  };
  fs.writeFileSync(deploymentPath, JSON.stringify(deployment, null, 2));
  console.log('\n📝 Updated deployment-spl.json');
}

addMetadata().catch(console.error);
```

### Step 3: Create Metadata JSON

Create a metadata JSON file (host on GitHub or IPFS):

**`metadata.json`**:
```json
{
  "name": "Velirion",
  "symbol": "VLR",
  "description": "Velirion is a deflationary cryptocurrency with automatic 0.5% burn on transfers, designed for the Velirion ecosystem.",
  "image": "https://your-domain.com/velirion-logo.png",
  "external_url": "https://velirion.io",
  "attributes": [
    {
      "trait_type": "Type",
      "value": "Deflationary Token"
    },
    {
      "trait_type": "Burn Rate",
      "value": "0.5%"
    },
    {
      "trait_type": "Network",
      "value": "Solana"
    },
    {
      "trait_type": "Standard",
      "value": "SPL Token"
    }
  ],
  "properties": {
    "category": "token",
    "creators": [
      {
        "address": "JCoP8cPACMY6aj4fYybZ6e6vLfHi2WSzsGaY98UMLskX",
        "share": 100
      }
    ]
  }
}
```

### Step 4: Run the Script

```bash
cd ~/velirion-sc/solana

# Install dependencies
npm install @metaplex-foundation/mpl-token-metadata @solana/web3.js

# Run script
node scripts/add-metadata.js
```

---

## 🔄 Alternative: Quick Metadata Script (Simpler)

If the above is complex, use this simpler approach with `spl-token` CLI:

```bash
# Install Metaplex CLI
npm install -g @metaplex-foundation/js

# Or use spl-token with metadata (Token-2022 only)
# This requires redeploying with Token-2022
```

---

## 📊 What Metadata Provides

Once added, your token will have:
- ✅ **Name**: "Velirion"
- ✅ **Symbol**: "VLR"
- ✅ **Logo**: Display image in wallets
- ✅ **Description**: Token information
- ✅ **Properties**: Additional attributes

### Where It Shows Up
- Phantom wallet
- Solana Explorer
- Solflare wallet
- Jupiter aggregator
- Raydium DEX
- Any Solana dApp

---

## 🎨 Creating Token Logo

### Requirements
- **Size**: 512x512px or 1000x1000px
- **Format**: PNG with transparency
- **File size**: < 100KB
- **Style**: Professional, recognizable

### Hosting Options
1. **GitHub**: Upload to your repo's `assets/` folder
2. **IPFS**: Use Pinata or NFT.Storage
3. **CDN**: Use Cloudflare or similar

### Example Logo URL
```
https://raw.githubusercontent.com/velirion/assets/main/vlr-logo.png
```

---

## 🚀 Quick Start (5 minutes)

### Fastest Way to Add Metadata

```bash
cd ~/velirion-sc/solana

# 1. Install dependencies
npm install @metaplex-foundation/mpl-token-metadata @solana/web3.js

# 2. Create the script (copy from above)
nano scripts/add-metadata.js

# 3. Update TOKEN_URI with your metadata JSON URL

# 4. Run it
node scripts/add-metadata.js
```

---

## ✅ Verification

After adding metadata, verify on Solana Explorer:

```
https://explorer.solana.com/address/CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM?cluster=devnet
```

You should see:
- Token name: "Velirion"
- Token symbol: "VLR"
- Token logo (if provided)
- Metadata account address

---

## 🔧 Troubleshooting

### Issue: "Metadata already exists"
```bash
# Check existing metadata
solana account <METADATA_PDA> --url devnet
```

### Issue: "Invalid URI"
- Ensure URI is publicly accessible
- Use HTTPS (not HTTP)
- Verify JSON is valid

### Issue: "Insufficient funds"
```bash
# Get more SOL
solana airdrop 1 --url devnet
```

---

## 📝 Update Deployment Documentation

After adding metadata, update `deployment-spl.json`:

```json
{
  "network": "devnet",
  "programId": "CehR3hndPUMTtLJe2hzQo9Hu538KTb2TdbjPugVP72Tr",
  "mintAddress": "CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM",
  "mintAuthority": "JCoP8cPACMY6aj4fYybZ6e6vLfHi2WSzsGaY98UMLskX",
  "decimals": 9,
  "deployer": "JCoP8cPACMY6aj4fYybZ6e6vLfHi2WSzsGaY98UMLskX",
  "timestamp": "2025-10-30T07:50:00.000Z",
  "transactionSignature": "5grzyvGxBDscrdUSEpF41xU1xKnGoVXGoGQTcXaRgZy7M1ELUZX2RE81UThi3obarrwRN7WGLkL7AzsMkwBbzaK4",
  "metadata": {
    "name": "Velirion",
    "symbol": "VLR",
    "uri": "https://your-metadata-url.com/metadata.json",
    "metadataAddress": "<METADATA_PDA>",
    "addedAt": "2025-10-31T00:00:00.000Z"
  }
}
```

---

## 🎯 Next Steps

1. **Create metadata JSON** and host it
2. **Create token logo** (512x512 PNG)
3. **Run metadata script** to add metadata
4. **Verify on Explorer** that metadata shows
5. **Update documentation** with metadata info

---

## 💡 Important Notes

- Metadata is **separate** from the mint account
- Metadata is **stored on-chain** (costs ~0.01 SOL)
- Metadata can be **updated** if `isMutable: true`
- Metadata is **permanent** once added
- Standard used: **Metaplex Token Metadata**

---

**Ready to add metadata?** Start with creating the metadata JSON and logo! 🎨
