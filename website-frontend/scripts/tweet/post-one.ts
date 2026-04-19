/**
 * Post a single tweet by id immediately.
 *
 * Usage:
 *   npm run tweet -- <id>
 *
 * Example:
 *   npm run tweet -- ascii-to-diagram-2026-04-20
 *
 * The tweet file must exist at src/data/tweets/<id>.md and have status: draft.
 */

import { loadTweet, postTweet, markPosted } from './lib.js';

const id = process.argv[2];

if (!id) {
  console.error('Usage: npm run tweet -- <id>');
  console.error('Example: npm run tweet -- ascii-to-diagram-2026-04-20');
  process.exit(1);
}

const tweet = await loadTweet(id);

if (tweet.data.status === 'posted') {
  console.warn(`⚠ Tweet "${id}" is already posted (id: ${tweet.data.postedTweetId}). Skipping.`);
  process.exit(0);
}

console.log(`Posting tweet "${id}"...`);
console.log('---');
console.log(tweet.content);
console.log('---');

const tweetId = await postTweet(tweet);
await markPosted(tweet, tweetId);

console.log(`✓ Posted: https://x.com/i/status/${tweetId}`);
