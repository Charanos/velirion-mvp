const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Configuration
const MINT_ADDRESS = 'CFfZ1KGxiywpSzuU1VizsxVDh8Efrb2hTyVZZvFjgyXM';
const TOKEN_NAME = 'Velirion';
const TOKEN_SYMBOL = 'VLR';
const TOKEN_URI = 'https://raw.githubusercontent.com/velirion/metadata/main/token-metadata.json';
const DEPLOYMENT_FILE = path.join(__dirname, '..', 'deployment-spl.json');

async function addMetadata() {
  try {
    console.log('🏷️  Adding metadata to Velirion SPL Token...\n');
    console.log('═══════════════════════════════════════════════════\n');

    console.log('🪙 Mint Address:', MINT_ADDRESS);
    console.log('📝 Name:', TOKEN_NAME);
    console.log('🏷️  Symbol:', TOKEN_SYMBOL);
    console.log('🔗 URI:', TOKEN_URI);
    console.log('\n');

    // Check if spl-token CLI is available
    try {
      execSync('spl-token --version', { stdio: 'pipe' });
      console.log('✅ spl-token CLI found');
    } catch (error) {
      console.log('❌ spl-token CLI not found');
      console.log('Install with: cargo install spl-token-cli');
      return;
    }

    // Check wallet balance
    try {
      console.log('💰 Checking SOL balance...');
      const balanceOutput = execSync('solana balance --url devnet', { encoding: 'utf8' });
      console.log('✅ Wallet balance:', balanceOutput.trim());

      const balance = parseFloat(balanceOutput.split(' ')[0]);
      if (balance < 0.01) {
        console.log('⚠️  Low balance. Need at least 0.01 SOL for metadata.');
        console.log('Run: solana airdrop 1 --url devnet');
        return;
      }
    } catch (error) {
      console.log('❌ Could not check balance. Make sure Solana CLI is configured.');
      return;
    }

    // Add metadata using spl-token CLI
    console.log('📤 Adding metadata...');
    const command = `spl-token create-metadata "${TOKEN_NAME}" "${TOKEN_SYMBOL}" "${TOKEN_URI}" ${MINT_ADDRESS} --url devnet`;

    console.log('Running:', command);
    const result = execSync(command, {
      encoding: 'utf8',
      stdio: 'inherit'
    });

    console.log('\n═══════════════════════════════════════════════════');
    console.log('✅ SUCCESS! Metadata added to Velirion token!');
    console.log('═══════════════════════════════════════════════════\n');

    // Update deployment file
    console.log('📝 Updating deployment-spl.json...');
    const deployment = JSON.parse(fs.readFileSync(DEPLOYMENT_FILE, 'utf-8'));

    deployment.metadata = {
      name: TOKEN_NAME,
      symbol: TOKEN_SYMBOL,
      uri: TOKEN_URI,
      addedAt: new Date().toISOString(),
      method: 'spl-token CLI'
    };

    fs.writeFileSync(DEPLOYMENT_FILE, JSON.stringify(deployment, null, 2));
    console.log('✅ Updated deployment-spl.json');

    console.log('\n🔗 View on Explorer:');
    console.log(`   Token: https://explorer.solana.com/address/${MINT_ADDRESS}?cluster=devnet`);

    console.log('\n🎉 Metadata addition complete!\n');

  } catch (error) {
    console.error('\n❌ Error adding metadata:', error.message);

    if (error.message.includes('insufficient funds')) {
      console.log('\n💡 Solution: Get more SOL');
      console.log('   solana airdrop 1 --url devnet');
    } else if (error.message.includes('already exists')) {
      console.log('\n⚠️  Metadata already exists for this token!');
    } else {
      console.log('\n💡 Check the error message above.');
      console.log('   Make sure your wallet has SOL and spl-token CLI is installed.');
    }

    process.exit(1);
  }
}

// Run the script
console.log('\n╔═══════════════════════════════════════════════════╗');
console.log('║     Velirion Token Metadata Addition Script      ║');
console.log('╚═══════════════════════════════════════════════════╝\n');

addMetadata().catch(console.error);
