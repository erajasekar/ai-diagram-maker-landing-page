# Tweet Queue

Each file in this directory represents one tweet ready for posting.

Use `src/data/twitter-posts.md` to draft and review variants, then promote a chosen variant here when it's ready to schedule or post.

## File format

`<id>.md` — filename becomes the tweet id (no spaces, use hyphens).

```markdown
---
id: ascii-to-diagram-2026-04-20
status: draft
scheduledAt: 2026-04-20T14:00:00Z
---
AI gives you ASCII diagrams. Your team needs shareable visuals.

The gap is one prompt away.

"Convert this ASCII diagram into a cleaner flowchart using AI Diagram Maker."

aidiagrammaker.com/blog/ascii-to-diagram

#ASCII #ClaudeCode #MCP #SoftwareEngineering
```

## Front-matter fields

| Field          | Required | Description                                                          |
| -------------- | -------- | -------------------------------------------------------------------- |
| `id`           | yes      | Unique identifier (should match the filename)                        |
| `status`       | yes      | `draft` — not yet posted; `posted` — already published               |
| `scheduledAt`  | no       | ISO 8601 UTC datetime. If set, the cron job posts it when due.       |
| `postedAt`     | auto     | Set automatically after posting                                      |
| `postedTweetId`| auto     | X (Twitter) tweet ID — set automatically after posting               |

- Omit `scheduledAt` for manual / on-demand-only posts.
- Once `status: posted`, the tweet is skipped by all scripts forever.

## Commands

```bash
# Post a specific tweet right now
npm run tweet -- <id>

# Post all tweets whose scheduledAt has passed (run by GitHub Actions daily)
npm run tweet:scheduled
```

## Secrets required

Set these in your environment (`.env` locally, GitHub repo Secrets for CI):

```
X_API_KEY=
X_API_KEY_SECRET=
X_ACCESS_TOKEN=
X_ACCESS_TOKEN_SECRET=
```

Generate them at [developer.twitter.com](https://developer.twitter.com) — your App needs **Read + Write** permissions with OAuth 1.0a User Context.
