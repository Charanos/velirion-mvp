const { Connection, PublicKey } = require('@solana/web3.js');

// Metaplex Token Metadata program ID (public constant)
const TOKEN_METADATA_PROGRAM_ID = new PublicKey('metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s');

// Configuration
const RPC_URL = 'https://api.devnet.solana.com';
const MINT_ADDRESS = 'CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM';

async function verifyMetadata() {
  try {
    console.log('\n🔍 Verifying Velirion Token Metadata...\n');
    console.log('═══════════════════════════════════════════════════\n');

    // Connect to Solana
    const connection = new Connection(RPC_URL, 'confirmed');
    const mint = new PublicKey(MINT_ADDRESS);

    console.log('🪙 Mint Address:', mint.toString());

    // Derive metadata PDA
    const [metadataPDA] = PublicKey.findProgramAddressSync(
      [
        Buffer.from('metadata'),
        TOKEN_METADATA_PROGRAM_ID.toBuffer(),
        mint.toBuffer(),
      ],
      TOKEN_METADATA_PROGRAM_ID
    );

    console.log('📍 Metadata PDA:', metadataPDA.toString());

    // Check if metadata exists
    console.log('\n🔎 Checking metadata account...');
    const metadataAccount = await connection.getAccountInfo(metadataPDA);

    if (!metadataAccount) {
      console.log('\n❌ No metadata found for this token!');
      console.log('\n💡 Run the add-metadata script:');
      console.log('   node scripts/add-metadata.js\n');
      return;
    }

    console.log('✅ Metadata account exists!');
    console.log('\n📊 Account Details:');
    console.log('   Owner:', metadataAccount.owner.toString());
    console.log('   Lamports:', metadataAccount.lamports);
    console.log('   Data Length:', metadataAccount.data.length, 'bytes');
    console.log('   Executable:', metadataAccount.executable);

    // Try to decode metadata (basic check)
    const data = metadataAccount.data;
    console.log('\n📝 Metadata Status: ACTIVE');

    console.log('\n🔗 View on Explorer:');
    console.log(`   Token: https://explorer.solana.com/address/${MINT_ADDRESS}?cluster=devnet`);
    console.log(`   Metadata: https://explorer.solana.com/address/${metadataPDA.toString()}?cluster=devnet`);

    console.log('\n✅ Verification complete!\n');

  } catch (error) {
    console.error('\n❌ Error verifying metadata:', error.message);
    process.exit(1);
  }
}

verifyMetadata().catch(console.error);
