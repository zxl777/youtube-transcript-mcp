#!/usr/bin/env node
/**
 * Minimal, zero-dependency example of calling the YouTube Transcript MCP server
 * over Streamable HTTP (JSON-RPC). No SDK, no install — just `node`.
 *
 * Tool calls need an API key. Create a free one (10 requests a day) at
 * https://youtube-transcript.ai/get-api-key and pass it in YT_TRANSCRIPT_KEY.
 *
 *   YT_TRANSCRIPT_KEY=YOUR_KEY node examples/quickstart.mjs <youtube-url-or-id> [lang]
 *
 * Example:
 *   YT_TRANSCRIPT_KEY=YOUR_KEY node examples/quickstart.mjs https://youtu.be/dQw4w9WgXcQ
 *   YT_TRANSCRIPT_KEY=YOUR_KEY node examples/quickstart.mjs dQw4w9WgXcQ es
 */

const ENDPOINT = 'https://youtube-transcript.ai/mcp'
const video = process.argv[2] || 'dQw4w9WgXcQ'
const lang = process.argv[3] // optional
const key = process.env.YT_TRANSCRIPT_KEY
if (!key) {
  console.error('Set YT_TRANSCRIPT_KEY to your API key. Create one at https://youtube-transcript.ai/get-api-key')
  process.exit(1)
}

let nextId = 1
async function rpc(method, params) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ jsonrpc: '2.0', id: nextId++, method, params }),
  })
  const json = await res.json()
  if (json.error) throw new Error(`${method} failed: ${json.error.message}`)
  return json.result
}

// 1) Handshake
const info = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'quickstart', version: '1.0.0' } })
console.error(`Connected to ${info.serverInfo.name} v${info.serverInfo.version}`)

// 2) Discover tools
const { tools } = await rpc('tools/list')
console.error(`Tools: ${tools.map((t) => t.name).join(', ')}`)

// 3) Call the tool
const out = await rpc('tools/call', {
  name: 'get_youtube_transcript',
  arguments: { video, ...(lang ? { lang } : {}) },
})

const text = out.content.map((c) => c.text).join('\n')
if (out.isError) {
  console.error('Tool returned an error:')
  console.error(text)
  process.exit(1)
}

// Transcript goes to stdout so you can pipe it: `node quickstart.mjs <id> > out.txt`
console.log(text)
