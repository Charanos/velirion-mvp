const { Connection, PublicKey, Keypair, Transaction, TransactionInstruction, sendAndConfirmTransaction } = require('@solana/web3.js');
const fs = require('fs');
const path = require('path');

// Metaplex Token Metadata program ID
const METADATA_PROGRAM_ID = new PublicKey('metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s');

// Configuration
const RPC_URL = 'https://api.devnet.solana.com';
const MINT_ADDRESS = 'CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM';
const WALLET_PATH = process.env.HOME + '/.config/solana/id.json';

// Token Metadata
const TOKEN_NAME = 'Velirion';
const TOKEN_SYMBOL = 'VLR';
const TOKEN_URI = 'https://raw.githubusercontent.com/velirion/metadata/main/token-metadata.json';
const DEPLOYMENT_FILE = path.join(__dirname, '..', 'deployment-spl.json');

function createMetadataInstruction(mint, mintAuthority, payer, updateAuthority, metadataPDA) {
  // CreateMetadataAccountV3 discriminator
  const discriminator = Buffer.from([33, 0, 0, 0]); // 33 = CreateMetadataAccountV3

  // CreateMetadataAccountArgsV3 structure
  const data = {
    name: TOKEN_NAME,
    symbol: TOKEN_SYMBOL,
    uri: TOKEN_URI,
    sellerFeeBasisPoints: 0,
    creators: null,
    collection: null,
    uses: null,
  };

  // Serialize the data properly
  // Format: discriminator + name_len + name + symbol_len + symbol + uri_len + uri + seller_fee + creators + collection + uses

  const nameBytes = Buffer.from(data.name, 'utf8');
  const nameLen = Buffer.alloc(4);
  nameLen.writeUInt32LE(nameBytes.length, 0);

  const symbolBytes = Buffer.from(data.symbol, 'utf8');
  const symbolLen = Buffer.alloc(4);
  symbolLen.writeUInt32LE(symbolBytes.length, 0);

  const uriBytes = Buffer.from(data.uri, 'utf8');
  const uriLen = Buffer.alloc(4);
  uriLen.writeUInt32LE(uriBytes.length, 0);

  const sellerFee = Buffer.alloc(2);
  sellerFee.writeUInt16LE(data.sellerFeeBasisPoints, 0);

  // Creators: Option<Vec<Creator>> - None = 0
  const creators = Buffer.from([0]);

  // Collection: Option<Collection> - None = 0
  const collection = Buffer.from([0]);

  // Uses: Option<Uses> - None = 0
  const uses = Buffer.from([0]);

  const instructionData = Buffer.concat([
    discriminator,
    nameLen, nameBytes,
    symbolLen, symbolBytes,
    uriLen, uriBytes,
    sellerFee,
    creators,
    collection,
    uses
  ]);

  // Instruction accounts
  const keys = [
    { pubkey: metadataPDA, isSigner: false, isWritable: true },          // metadata
    { pubkey: mint, isSigner: false, isWritable: false },                // mint
    { pubkey: mintAuthority, isSigner: true, isWritable: false },        // mint authority
    { pubkey: payer, isSigner: true, isWritable: true },                 // payer
    { pubkey: updateAuthority, isSigner: false, isWritable: false },     // update authority
    { pubkey: new PublicKey('11111111111111111111111111111112'), isSigner: false, isWritable: false }, // system program
    { pubkey: new PublicKey('SysvarRent111111111111111111111111111111111'), isSigner: false, isWritable: false }, // rent sysvar
  ];

  return new TransactionInstruction({
    programId: METADATA_PROGRAM_ID,
    keys: keys,
    data: instructionData
  });
}

async function addMetadata() {
  try {
    console.log('🏷️  Adding Velirion Token Metadata...\n');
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
      console.log('\n⚠️  Low balance. Need at least 0.01 SOL for metadata.');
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
        METADATA_PROGRAM_ID.toBuffer(),
        mint.toBuffer(),
      ],
      METADATA_PROGRAM_ID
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
    console.log('\n📝 Creating metadata instruction...');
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

    const { blockhash } = await connection.getLatestBlockhash();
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
    console.log('\n🎉 Metadata addition complete!\n');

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
      status: 'completed'
    };

    fs.writeFileSync(DEPLOYMENT_FILE, JSON.stringify(deployment, null, 2));
    console.log('✅ Updated deployment-spl.json');

  } catch (error) {
    console.error('\n❌ Error adding metadata:', error.message);

    if (error.message.includes('insufficient funds')) {
      console.log('\n💡 Solution: Get more SOL');
      console.log('   solana airdrop 1 --url devnet');
    } else if (error.message.includes('already exists')) {
      console.log('\n⚠️  Metadata already exists for this token!');
    } else {
      console.log('\n💡 Check the error message above.');
      console.log('   Make sure your wallet has SOL and the mint address is correct.');
    }

    process.exit(1);
  }
}

// Run the script
console.log('\n╔═══════════════════════════════════════════════════╗');
console.log('║     Velirion Token Metadata Addition Script      ║');
console.log('╚═══════════════════════════════════════════════════╝\n');

addMetadata().catch(console.error);
