import slugify from 'limax';

const testFiles = [
  'Handles Layout, Alignment & Styling',
  'History & Version Control'
];

testFiles.forEach(name => {
  const slug = slugify(name);
  console.log(`"${name}" -> "${slug}"`);
});
