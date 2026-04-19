/**
 * Post all tweets that are due (scheduledAt <= now, status: draft).
 * Designed to be run by the GitHub Actions daily cron job.
 *
 * Usage:
 *   npm run tweet:scheduled
 *
 * After posting, each tweet's front-matter is updated with status: posted,
 * postedAt, and postedTweetId so the file can be committed back to the repo.
 */

import { loadAllTweets, postTweet, markPosted } from './lib.js';

const now = new Date();
const tweets = await loadAllTweets();

const due = tweets.filter((t) => {
  if (t.data.status !== 'draft') return false;
  if (!t.data.scheduledAt) return false;
  return new Date(t.data.scheduledAt) <= now;
});

if (due.length === 0) {
  console.log(`No tweets due as of ${now.toISOString()}. Nothing to post.`);
  process.exit(0);
}

console.log(`Found ${due.length} tweet(s) due for posting.`);

let posted = 0;
let failed = 0;

for (const tweet of due) {
  const id = tweet.data.id;
  try {
    console.log(`\nPosting "${id}" (scheduled: ${tweet.data.scheduledAt})...`);
    console.log('---');
    console.log(tweet.content);
    console.log('---');

    const tweetId = await postTweet(tweet);
    await markPosted(tweet, tweetId);

    console.log(`✓ Posted: https://x.com/i/status/${tweetId}`);
    posted++;
  } catch (err) {
    console.error(`✗ Failed to post "${id}":`, err instanceof Error ? err.message : err);
    failed++;
  }
}

console.log(`\nDone. ${posted} posted, ${failed} failed.`);

if (failed > 0) {
  process.exit(1);
}
