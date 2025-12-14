import fs from 'fs';
import path from 'path';
import slugify from 'limax';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const postsDir = path.join(__dirname, 'src/data/post');
const baseUrl = 'https://aidiagrammaker.com';

// Function to slugify filename matching Astro's actual behavior
// Astro removes "&" entirely rather than converting to "and"
function cleanSlug(text = '') {
  // First remove "&" characters (Astro's behavior)
  const withoutAmpersand = text.replace(/\s*&\s*/g, ' ');
  
  // Then apply limax slugify
  return withoutAmpersand
    .trim()
    .replace(/^\/|\/$/g, '') // trim slashes
    .split('/')
    .map((slug) => slugify(slug))
    .join('/');
}

// Function to extract and fix canonical URL in MDX file
function fixCanonicalUrl(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const fileName = path.basename(filePath, '.mdx');
  
  // Generate correct slug from filename
  const slug = cleanSlug(fileName);
  const correctCanonical = `${baseUrl}/blog/${slug}`;
  
  // Check if canonical already exists and update it
  const canonicalRegex = /canonical:\s*(https?:\/\/[^\s]+)/;
  const match = content.match(canonicalRegex);
  
  let updatedContent = content;
  
  if (match) {
    const currentCanonical = match[1];
    if (currentCanonical !== correctCanonical) {
      console.log(`Fixing: ${fileName}`);
      console.log(`  Old: ${currentCanonical}`);
      console.log(`  New: ${correctCanonical}`);
      updatedContent = content.replace(canonicalRegex, `canonical: ${correctCanonical}`);
    } else {
      console.log(`✓ Already correct: ${fileName}`);
    }
  } else {
    // Add canonical if it doesn't exist
    console.log(`Adding canonical to: ${fileName}`);
    // Find metadata section and add canonical
    const metadataRegex = /(metadata:\s*\n)/;
    if (content.match(metadataRegex)) {
      updatedContent = content.replace(metadataRegex, `$1  canonical: ${correctCanonical}\n`);
    } else {
      // Add metadata section before the closing ---
      const frontmatterRegex = /(---\n[\s\S]*?)(---)/;
      updatedContent = content.replace(frontmatterRegex, `$1metadata:\n  canonical: ${correctCanonical}\n$2`);
    }
  }
  
  return { content: updatedContent, canonical: correctCanonical, changed: updatedContent !== content };
}

// Main function
function main() {
  console.log('Starting canonical URL fixes (v2 - matching Astro behavior)...\n');
  
  const files = fs.readdirSync(postsDir).filter(file => file.endsWith('.mdx'));
  const canonicals = [];
  let changedCount = 0;
  
  files.forEach(file => {
    const filePath = path.join(postsDir, file);
    const result = fixCanonicalUrl(filePath);
    
    canonicals.push(result.canonical);
    
    if (result.changed) {
      fs.writeFileSync(filePath, result.content, 'utf-8');
      changedCount++;
    }
  });
  
  console.log(`\n✅ Fixed ${changedCount} out of ${files.length} files`);
  console.log(`\nAll canonical URLs:`);
  canonicals.forEach(url => console.log(url));
  
  // Save canonicals to a file for testing
  fs.writeFileSync(
    path.join(__dirname, 'canonical-urls.txt'),
    canonicals.join('\n'),
    'utf-8'
  );
  
  console.log(`\n📝 Saved all canonical URLs to canonical-urls.txt`);
}

main();
