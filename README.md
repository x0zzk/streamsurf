# StreamSurf

StreamSurf is a TypeScript/Bun project for discovering and channel-surfing live streams across Twitch and Kick.

## Current Goal

Build a typed multi-provider stream discovery backend with a shared stream model, provider adapters, and a ranking
function.

## Planned Features

- Twitch provider adapter
- Kick provider adapter
- Unified stream normalization
- Category-based stream discovery
- TV-like surf queue
- Basic ranking by viewer count, freshness, and content flags
- Future chat-velocity ranking

## Tech Stack

- Bun
- TypeScript
- Hono
- Zod
- Twitch API
- Kick API

## Development

```bash
bun install
bun run dev
```
