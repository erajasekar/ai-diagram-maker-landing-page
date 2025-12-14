import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read canonical URLs and convert to localhost
const canonicalUrls = fs.readFileSync(path.join(__dirname, 'canonical-urls.txt'), 'utf-8')
  .split('\n')
  .filter(url => url.trim());

const localUrls = canonicalUrls.map(url => 
  url.replace('https://aidiagrammaker.com', 'http://localhost:4321')
);

// Save local URLs for reference
fs.writeFileSync(
  path.join(__dirname, 'local-urls.txt'),
  localUrls.join('\n'),
  'utf-8'
);

console.log(`📝 Saved ${localUrls.length} local URLs to local-urls.txt\n`);

// Function to check if URL returns 200 (not 404)
async function checkUrl(url) {
  try {
    const response = await fetch(url, { 
      method: 'HEAD',
      redirect: 'follow'
    });
    
    return {
      url,
      status: response.status,
      ok: response.ok,
      redirected: response.redirected,
      finalUrl: response.url
    };
  } catch (error) {
    return {
      url,
      status: 0,
      ok: false,
      error: error.message
    };
  }
}

// Main verification function
async function verifyAllUrls() {
  console.log('🔍 Starting URL verification...\n');
  console.log(`Testing ${localUrls.length} URLs on localhost:4321\n`);
  
  const results = [];
  let successCount = 0;
  let failureCount = 0;
  
  for (let i = 0; i < localUrls.length; i++) {
    const url = localUrls[i];
    process.stdout.write(`[${i + 1}/${localUrls.length}] Checking ${url.split('/').pop()}... `);
    
    const result = await checkUrl(url);
    results.push(result);
    
    if (result.ok) {
      console.log(`✅ ${result.status}`);
      successCount++;
    } else {
      console.log(`❌ ${result.status || 'ERROR'}`);
      failureCount++;
      if (result.error) {
        console.log(`   Error: ${result.error}`);
      }
    }
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('📊 SUMMARY');
  console.log('='.repeat(80));
  console.log(`✅ Success: ${successCount}/${localUrls.length}`);
  console.log(`❌ Failures: ${failureCount}/${localUrls.length}`);
  
  if (failureCount > 0) {
    console.log('\n❌ Failed URLs:');
    results
      .filter(r => !r.ok)
      .forEach(r => {
        console.log(`   ${r.url} - Status: ${r.status || 'ERROR'}`);
      });
  }
  
  // Save detailed results
  const detailedReport = results.map(r => ({
    url: r.url,
    status: r.status,
    ok: r.ok,
    error: r.error || null,
    redirected: r.redirected || false,
    finalUrl: r.finalUrl || null
  }));
  
  fs.writeFileSync(
    path.join(__dirname, 'url-verification-report.json'),
    JSON.stringify(detailedReport, null, 2),
    'utf-8'
  );
  
  console.log('\n📝 Detailed report saved to url-verification-report.json');
  
  if (failureCount === 0) {
    console.log('\n🎉 All URLs are working correctly!');
    process.exit(0);
  } else {
    console.log('\n⚠️  Some URLs failed. Please check the report above.');
    process.exit(1);
  }
}

// Check if we should run verification
const args = process.argv.slice(2);
if (args.includes('--verify') || args.includes('-v')) {
  console.log('⚠️  Make sure your dev server is running on http://localhost:4321\n');
  verifyAllUrls();
} else {
  console.log('Local URLs have been saved to local-urls.txt');
  console.log('\nTo verify URLs, run:');
  console.log('  node verify-urls.js --verify');
  console.log('\nMake sure your dev server is running first:');
  console.log('  npm run dev');
}
