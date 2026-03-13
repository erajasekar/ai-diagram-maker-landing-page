#!/usr/bin/env node

/**
 * Content Map CSV Generator
 * Scans blog and glossary MDX files, extracts frontmatter, and writes a CSV
 * for use as AI agent context (e.g. internal linking research).
 *
 * Skips when VERCEL or CI is set (production/CI). Run locally via:
 *   npm run generate-content-map
 * Or automatically before `npm run build` in local dev.
 *
 * Output: content-map.csv (project root)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const DIRS = [
  { dir: path.join(ROOT, 'src', 'data', 'post'), type: 'blog' },
  { dir: path.join(ROOT, 'src', 'data', 'glossary'), type: 'glossary' },
];

const OUT_FILE = path.join(ROOT, 'content-map.csv');

const CSV_HEADERS = ['type', 'title', 'description', 'file_path', 'public_url'];

function escapeCsvValue(value) {
  if (value == null) return '';
  const s = String(value).trim();
  const needsQuotes = /[",\n\r]/.test(s);
  if (!needsQuotes) return s;
  return '"' + s.replace(/"/g, '""') + '"';
}

function extractFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  try {
    return yaml.load(match[1], { schema: yaml.JSON_SCHEMA });
  } catch {
    return null;
  }
}

function getMdxFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && /\.mdx?$/i.test(d.name))
    .map((d) => path.join(dir, d.name));
}

function buildRow(type, filePath, front) {
  const relativePath = path.relative(ROOT, filePath);
  const title = front?.title ?? '';
  const description = front?.excerpt ?? '';
  const publicUrl = front?.metadata?.canonical ?? '';
  return [type, title, description, relativePath, publicUrl];
}

function main() {
  if (process.env.VERCEL || process.env.CI) {
    process.exit(0);
  }

  const rows = [CSV_HEADERS];

  for (const { dir, type } of DIRS) {
    for (const filePath of getMdxFiles(dir)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const front = extractFrontmatter(content);
      rows.push(buildRow(type, filePath, front));
    }
  }

  const csv = rows
    .map((row) => row.map(escapeCsvValue).join(','))
    .join('\n');

  fs.writeFileSync(OUT_FILE, csv + '\n', 'utf-8');
  console.log(`Wrote ${rows.length - 1} entries to ${path.relative(ROOT, OUT_FILE)}`);
}

main();
