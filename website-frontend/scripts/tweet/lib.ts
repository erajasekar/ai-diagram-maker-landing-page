import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { TwitterApi } from 'twitter-api-v2';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TWEETS_DIR = path.resolve(__dirname, '../../src/data/tweets');

export interface TweetFrontMatter {
  id: string;
  status: 'draft' | 'posted';
  scheduledAt?: string;
  postedAt?: string;
  postedTweetId?: string;
}

export interface Tweet {
  filePath: string;
  data: TweetFrontMatter;
  content: string;
}

export function getClient(): TwitterApi {
  const { X_API_KEY, X_API_KEY_SECRET, X_ACCESS_TOKEN, X_ACCESS_TOKEN_SECRET } = process.env;

  if (!X_API_KEY || !X_API_KEY_SECRET || !X_ACCESS_TOKEN || !X_ACCESS_TOKEN_SECRET) {
    throw new Error(
      'Missing X API credentials. Set X_API_KEY, X_API_KEY_SECRET, X_ACCESS_TOKEN, X_ACCESS_TOKEN_SECRET in your environment.'
    );
  }

  return new TwitterApi({
    appKey: X_API_KEY,
    appSecret: X_API_KEY_SECRET,
    accessToken: X_ACCESS_TOKEN,
    accessSecret: X_ACCESS_TOKEN_SECRET,
  });
}

export async function loadTweet(id: string): Promise<Tweet> {
  const filePath = path.join(TWEETS_DIR, `${id}.md`);
  const raw = await fs.readFile(filePath, 'utf8').catch(() => {
    throw new Error(`Tweet file not found: ${filePath}`);
  });

  const parsed = matter(raw);
  const data = parsed.data as TweetFrontMatter;
  const content = parsed.content.trim();

  if (!data.id) data.id = id;

  return { filePath, data, content };
}

export async function loadAllTweets(): Promise<Tweet[]> {
  let entries: string[];
  try {
    entries = await fs.readdir(TWEETS_DIR);
  } catch {
    return [];
  }

  const tweets: Tweet[] = [];
  for (const entry of entries) {
    if (!entry.endsWith('.md')) continue;
    const id = entry.replace(/\.md$/, '');
    const tweet = await loadTweet(id);
    tweets.push(tweet);
  }

  return tweets;
}

export function validateTweet(tweet: Tweet): void {
  // X counts URLs as 23 chars regardless of actual length; count conservatively.
  if (tweet.content.length === 0) {
    throw new Error(`Tweet "${tweet.data.id}" has empty content.`);
  }

  if (tweet.content.length > 280) {
    throw new Error(
      `Tweet "${tweet.data.id}" is ${tweet.content.length} chars — exceeds the 280-character limit.`
    );
  }
}

export async function postTweet(tweet: Tweet): Promise<string> {
  validateTweet(tweet);

  const client = getClient();
  const { data } = await client.v2.tweet(tweet.content);
  return data.id;
}

export async function markPosted(tweet: Tweet, tweetId: string): Promise<void> {
  const updated = matter.stringify(tweet.content, {
    ...tweet.data,
    status: 'posted',
    postedAt: new Date().toISOString(),
    postedTweetId: tweetId,
  });

  await fs.writeFile(tweet.filePath, updated, 'utf8');
}
