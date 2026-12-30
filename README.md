# YouTube Transcript MCP Server

Give Claude, ChatGPT, Gemini, Cursor, Claude Code, Codex and any MCP client the ability to read and research YouTube: full transcripts, search inside videos, channel tracking, comments, and full-text search over 100 million spoken sentences.

Hosted by [youtube-transcript.ai](https://youtube-transcript.ai). Nothing to install, sign in with Google, free tier included.

```
https://youtube-transcript.ai/mcp/oauth
```

- **Works where local servers can't.** Claude and ChatGPT on the web and on phones, and agents running on cloud servers, where YouTube often blocks transcript requests.
- **16 tools, not just one.** Read a single chapter of a 3-hour podcast, search 5 videos for the same keywords in one call, or see which channels talk about a topic the most.
- **Built for agents.** Every result carries timestamp links, long transcripts come in parts, and cheap tools (search inside a video) save reading whole transcripts.

No AI client? Paste a link at [youtube-transcript.ai](https://youtube-transcript.ai) and get the transcript in your browser.

[Use cases](use-cases/) · [Claude Code plugin](#claude-code-plugin) · [Tools](#tools) · [Pricing](#pricing)

---

## Connect

### Claude (web, desktop, mobile)

Settings → Customize → Connectors → **+ Add** → **Add custom connector**.
Name `youtube-transcript.ai`, URL `https://youtube-transcript.ai/mcp/oauth`. Sign in with Google and click Allow.

### ChatGPT

Plugins in the sidebar → **Add** → **Add custom MCP server**.
URL `https://youtube-transcript.ai/mcp/oauth`, Authentication **OAuth**. Create, then sign in with Google.

### Gemini

Settings → Personal Intelligence → Connected Apps → **+ Custom**.
MCP Server URL `https://youtube-transcript.ai/mcp/oauth`, then sign in with Google.

### Claude Code

```bash
claude mcp add --transport http --scope user youtube-transcript https://youtube-transcript.ai/mcp/oauth
```

Then run `claude mcp login youtube-transcript` (or open `/mcp`) and sign in. Or install the [plugin](#claude-code-plugin), which adds the server, six commands and a research skill.

### Cursor

In `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "youtube-transcript": { "url": "https://youtube-transcript.ai/mcp/oauth" }
  }
}
```

Then click **Connect** next to it in Cursor's MCP settings.

### Codex

In `~/.codex/config.toml`, then run `codex mcp login youtube-transcript`:

```toml
[mcp_servers.youtube-transcript]
url = "https://youtube-transcript.ai/mcp/oauth"
```

### Claude Desktop config, Windsurf, Cline and other local-only clients

Use the local bridge from npm. [Create a free key](https://youtube-transcript.ai/get-api-key) first (Google sign-in, about a minute):

```json
{
  "mcpServers": {
    "youtube-transcript": {
      "command": "npx",
      "args": ["-y", "youtube-transcript-ai"],
      "env": { "YT_TRANSCRIPT_KEY": "YOUR_KEY" }
    }
  }
}
```

The bridge has no dependencies. It forwards each message to the hosted server and waits out rate limits. Source: [`bin/youtube-transcript-ai.mjs`](bin/youtube-transcript-ai.mjs).

### Any other MCP client

Remote Streamable HTTP server with an API key:

```
https://youtube-transcript.ai/mcp?key=YOUR_KEY
```

or the URL `https://youtube-transcript.ai/mcp` with the header `Authorization: Bearer YOUR_KEY`.

### Let your agent set it up

Paste [`https://youtube-transcript.ai/mcp.md`](https://youtube-transcript.ai/mcp.md) into a coding agent. It is these instructions written for an AI to follow.

---

## Use cases

Each one has a prompt to paste and the answer from a real run.

| | Requests |
|---|---|
| [Read one chapter of a 3-hour podcast](use-cases/podcast-chapter.md) | 2 |
| [Find every moment a video talks about something](use-cases/find-quotes.md) | 1 |
| [Break down a competitor's channel](use-cases/competitor-channel.md) | 4 |
| [Research a purchase across 5 reviews and their comments](use-cases/product-research.md) | 7 |
| [Track how much YouTube talks about something, week by week](use-cases/hype-tracking.md) | 1 |
| [Find the creators who talk about your topic](use-cases/creator-scouting.md) | 1 |
| [Keep up with a list of channels](use-cases/channel-watchlist.md) | 1 per channel |
| [Turn a how-to video into a checklist](use-cases/tutorial-to-checklist.md) | 1 |

---

## Claude Code plugin

```
/plugin install youtube-transcript --marketplace zxl777/youtube-transcript-mcp
```

On older Claude Code versions:

```
/plugin marketplace add zxl777/youtube-transcript-mcp
/plugin install youtube-transcript@youtube-transcript
```

It connects the server (sign in with Google on first use) and adds:

| Command | What it does |
|---|---|
| `/yt-summarize <url> [focus]` | Summary with a link to each key moment; reads only the chapters that matter on long videos |
| `/yt-quotes <url> <topic>` | Every moment the video talks about the topic, with timestamps |
| `/yt-research <question>` | Searches several videos, pulls what each says, checks the comments, counts how many sources back each point |
| `/yt-channel <@handle>` | What a channel publishes, what gets views, how its top videos open |
| `/yt-watchlist [@handles]` | What's new from the channels you follow (or from a `.yt-watchlist` file), with short summaries |
| `/yt-trend <phrase>` | Mentions per week, the channels that cover it most, and what people said |

### The youtube-deep-research skill

The plugin also includes a [skill](skills/youtube-deep-research/SKILL.md) for questions like "Do people who have owned a robot mower for a year still recommend it?". Claude can start it by itself when you ask what people on YouTube say. It reads several videos to the end, checks the comments, and writes a report with a link to the moment behind each point. A quick run uses at most 9 requests, so it fits in the free plan.

To use it in the Claude app, [connect the server](#claude-web-desktop-mobile), download the [skill as a ZIP](https://youtube-transcript.ai/skills/youtube-deep-research.zip), then open [claude.ai/plugins](https://claude.ai/plugins) and choose **Add** → **Upload plugin**. There is a [sample report and guide](https://youtube-transcript.ai/blog/claude-youtube-skill).

---

## Tools

**Videos and channels**

| Tool | What it does |
|---|---|
| `get_youtube_transcript` | Full transcript with title and metadata. Over 120,000 characters comes in parts, continued with `offset` |
| `get_transcript_section` | Only the part between two timestamps, e.g. one chapter |
| `find_in_transcript` | Only the passages that mention your keywords, each with a timestamp link |
| `get_transcripts_batch` | Up to 5 transcripts in one call, each cut to the length you choose |
| `find_in_videos` | The same keyword search across up to 5 videos, plus which ones never mention it |
| `get_video_details` | Title, channel, views, length, date, caption languages, description and chapters, no transcript |
| `get_video_comments` | Top comments with like counts |
| `search_youtube_videos` | YouTube search with filters for views, length and upload date |
| `list_channel_videos` | A channel's or playlist's videos with views and length, up to 500 |
| `latest_from_channels` | Newest uploads from up to 5 channels in one call |
| `get_account_status` | Plan, quota used and left today. Free to call |

**Spoken-word library**: full-text search over about 100 million sentences from about 425,000 English videos, growing every day.

| Tool | What it does |
|---|---|
| `search_spoken_words` | Sentences that contain a phrase, with a link to the moment |
| `get_spoken_context` | What was said around a moment |
| `rank_videos_by_topic` | Videos that mention something the most |
| `rank_channels_by_topic` | Channels that mention something the most |
| `spoken_mentions_over_time` | Mentions per day, week or month, as a rate per million sentences |

Parameters are in the tools' own descriptions, which every MCP client shows, and in [`mcp.md`](https://youtube-transcript.ai/mcp.md).

---

## Pricing

| Plan | Requests a day | Videos per batch call | Price |
|---|---|---|---|
| Free | 10 | 5 | $0 |
| Pro | 1,000 | 5 | $120 a year |
| Ultra | 5,000 | 25, up to 3 keys | $350 a year |

Every tool call is one request. Batch tools count one per video or channel. `get_account_status` is free. The count resets at 00:00 UTC. Upgrade from the [key page](https://youtube-transcript.ai/get-api-key).

## From code

The server speaks standard MCP over Streamable HTTP. A zero-dependency script is in [`examples/quickstart.mjs`](examples/quickstart.mjs):

```bash
YT_TRANSCRIPT_KEY=YOUR_KEY node examples/quickstart.mjs https://youtu.be/dQw4w9WgXcQ
```

Not using MCP? There is a plain [HTTP API](https://youtube-transcript.ai/api) as well.

## Notes

- The video needs captions, written by the uploader or auto-generated by YouTube.
- Not affiliated with YouTube or Google.
- Listed in the official MCP Registry as `ai.youtube-transcript/youtube-transcript`.
- [Privacy policy](https://youtube-transcript.ai/privacy)

## License

The code in this repository (the bridge, the plugin and the examples) is MIT. The hosted service is a paid product with a free tier.
