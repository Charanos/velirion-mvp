const { Connection, PublicKey, Keypair, Transaction, sendAndConfirmTransaction } = require('@solana/web3.js');
const fs = require('fs');
const path = require('path');

// Metaplex Token Metadata program ID
const TOKEN_METADATA_PROGRAM_ID = new PublicKey('metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s');

// Configuration
const RPC_URL = 'https://api.devnet.solana.com';
const MINT_ADDRESS = 'CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM';
const WALLET_PATH = process.env.HOME + '/.config/solana/id.json';

// Token Metadata
const TOKEN_NAME = 'Velirion';
const TOKEN_SYMBOL = 'VLR';
const TOKEN_URI = 'https://raw.githubusercontent.com/velirion/metadata/main/token-metadata.json';
const DEPLOYMENT_FILE = path.join(__dirname, '..', 'deployment-spl.json');

// Simple instruction data for CreateMetadataAccountV3
function createMetadataInstruction(mint, mintAuthority, payer, updateAuthority, metadataPDA) {
  // Instruction discriminator for CreateMetadataAccountV3
  const discriminator = Buffer.from([33, 0, 0, 0]); // CreateMetadataAccountV3

  // Pack the data
  const nameBytes = Buffer.from(TOKEN_NAME, 'utf8');
  const symbolBytes = Buffer.from(TOKEN_SYMBOL, 'utf8');
  const uriBytes = Buffer.from(TOKEN_URI, 'utf8');

  // Data structure: name (4 bytes len + content) + symbol (4 + content) + uri (4 + content) + seller_fee_basis_points (2) + creators (1 + 4) + collection (1 + 4) + uses (1 + 4)
  const nameLen = Buffer.alloc(4);
  nameLen.writeUInt32LE(nameBytes.length, 0);

  const symbolLen = Buffer.alloc(4);
  symbolLen.writeUInt32LE(symbolBytes.length, 0);

  const uriLen = Buffer.alloc(4);
  uriLen.writeUInt32LE(uriBytes.length, 0);

  const sellerFee = Buffer.alloc(2);
  sellerFee.writeUInt16LE(0, 0); // 0%

  const creators = Buffer.from([0]); // no creators
  const collection = Buffer.from([0]); // no collection
  const uses = Buffer.from([0]); // no uses

  const data = Buffer.concat([
    discriminator,
    nameLen, nameBytes,
    symbolLen, symbolBytes,
    uriLen, uriBytes,
    sellerFee,
    creators,
    collection,
    uses
  ]);

  // Accounts for the instruction
  const keys = [
    { pubkey: metadataPDA, isSigner: false, isWritable: true },          // metadata
    { pubkey: mint, isSigner: false, isWritable: false },                // mint
    { pubkey: mintAuthority, isSigner: true, isWritable: false },        // mint authority
    { pubkey: payer, isSigner: true, isWritable: true },                 // payer
    { pubkey: updateAuthority, isSigner: false, isWritable: false },     // update authority
    { pubkey: PublicKey.default, isSigner: false, isWritable: false },   // system program
    { pubkey: PublicKey.default, isSigner: false, isWritable: false },   // rent sysvar
  ];

  return {
    programId: TOKEN_METADATA_PROGRAM_ID,
    keys: keys,
    data: data
  };
}

async function addMetadata() {
  try {
    console.log('🏷️  Adding metadata to Velirion SPL Token...\n');
    console.log('═══════════════════════════════════════════════════\n');

    // Load wallet
    console.log('📂 Loading wallet...');
    const walletKeypair = Keypair.fromSecretKey(
      new Uint8Array(JSON.parse(fs.readFileSync(WALLET_PATH, 'utf-8')))
    );
    console.log('✅ Wallet loaded:', walletKeypair.publicKey.toString());

    // Connect to Solana
    console.log('\n🌐 Connecting to Solana Devnet...');
    const connection = new Connection(RPC_URL, 'confirmed');
    const balance = await connection.getBalance(walletKeypair.publicKey);
    console.log('✅ Connected! Balance:', (balance / 1e9).toFixed(4), 'SOL');

    if (balance < 0.01 * 1e9) {
      console.log('\n⚠️  Warning: Low balance. You need at least 0.01 SOL for metadata creation.');
      console.log('Run: solana airdrop 1 --url devnet');
      return;
    }

    // Mint public key
    const mint = new PublicKey(MINT_ADDRESS);
    console.log('\n🪙 Mint Address:', mint.toString());

    // Derive metadata PDA
    console.log('\n🔍 Deriving metadata PDA...');
    const [metadataPDA] = PublicKey.findProgramAddressSync(
      [
        Buffer.from('metadata'),
        TOKEN_METADATA_PROGRAM_ID.toBuffer(),
        mint.toBuffer(),
      ],
      TOKEN_METADATA_PROGRAM_ID
    );
    console.log('✅ Metadata PDA:', metadataPDA.toString());

    // Check if metadata already exists
    console.log('\n🔎 Checking if metadata already exists...');
    const metadataAccount = await connection.getAccountInfo(metadataPDA);
    if (metadataAccount) {
      console.log('\n⚠️  Metadata already exists for this token!');
      console.log('📍 Metadata Address:', metadataPDA.toString());
      console.log('\n🔗 View on Explorer:');
      console.log(`https://explorer.solana.com/address/${MINT_ADDRESS}?cluster=devnet`);
      return;
    }
    console.log('✅ No existing metadata found. Proceeding...');

    // Create metadata instruction
    console.log('\n📝 Creating metadata...');
    console.log('   Name:', TOKEN_NAME);
    console.log('   Symbol:', TOKEN_SYMBOL);
    console.log('   URI:', TOKEN_URI);

    const instruction = createMetadataInstruction(
      mint,
      walletKeypair.publicKey,
      walletKeypair.publicKey,
      walletKeypair.publicKey,
      metadataPDA
    );

    // Create and send transaction
    console.log('\n📤 Creating transaction...');
    const transaction = new Transaction().add(instruction);
    transaction.feePayer = walletKeypair.publicKey;

    const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
    transaction.recentBlockhash = blockhash;

    console.log('📤 Sending transaction...');
    const signature = await sendAndConfirmTransaction(
      connection,
      transaction,
      [walletKeypair],
      {
        commitment: 'confirmed',
        maxRetries: 3,
      }
    );

    console.log('\n═══════════════════════════════════════════════════');
    console.log('✅ SUCCESS! Metadata added to Velirion token!');
    console.log('═══════════════════════════════════════════════════\n');

    console.log('📊 Details:');
    console.log('   Transaction:', signature);
    console.log('   Metadata Address:', metadataPDA.toString());
    console.log('   Token Name:', TOKEN_NAME);
    console.log('   Token Symbol:', TOKEN_SYMBOL);

    console.log('\n🔗 View on Explorer:');
    console.log(`   Token: https://explorer.solana.com/address/${MINT_ADDRESS}?cluster=devnet`);
    console.log(`   Metadata: https://explorer.solana.com/address/${metadataPDA.toString()}?cluster=devnet`);
    console.log(`   Transaction: https://explorer.solana.com/tx/${signature}?cluster=devnet`);
    console.log('\n🎉 All done! Your token now has metadata!');
    console.log('💡 Tip: It may take a few minutes to appear in wallets and explorers.\n');

    // Update deployment file
    console.log('\n📝 Updating deployment-spl.json...');
    const deployment = JSON.parse(fs.readFileSync(DEPLOYMENT_FILE, 'utf-8'));

    deployment.metadata = {
      name: TOKEN_NAME,
      symbol: TOKEN_SYMBOL,
      uri: TOKEN_URI,
      metadataAddress: metadataPDA.toString(),
      addedAt: new Date().toISOString(),
      transactionSignature: signature,
    };

    fs.writeFileSync(DEPLOYMENT_FILE, JSON.stringify(deployment, null, 2));
    console.log('✅ Updated deployment-spl.json');

  } catch (error) {
    console.error('\n❌ Error adding metadata:', error);

    if (error.message.includes('insufficient funds')) {
      console.log('\n💡 Solution: Get more SOL with:');
      console.log('   solana airdrop 1 --url devnet');
    } else if (error.message.includes('blockhash')) {
      console.log('\n💡 Solution: Network issue. Try again in a moment.');
    } else {
      console.log('\n💡 Check the error above and try again.');
    }

    process.exit(1);
  }
}

// Run the script
console.log('\n╔═══════════════════════════════════════════════════╗');
console.log('║     Velirion Token Metadata Addition Script      ║');
console.log('╚═══════════════════════════════════════════════════╝\n');

addMetadata().catch(console.error);
