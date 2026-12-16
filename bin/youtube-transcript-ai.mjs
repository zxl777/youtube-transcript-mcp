#!/usr/bin/env node
/**
 * Local (stdio) MCP server for youtube-transcript.ai.
 *
 * For MCP clients that only launch local servers from a config file. It reads
 * JSON-RPC messages from stdin, forwards each one to the hosted server at
 * https://youtube-transcript.ai/mcp, and writes the replies to stdout.
 * No dependencies.
 *
 *   YT_TRANSCRIPT_KEY=YOUR_KEY npx -y youtube-transcript-ai
 *
 * Create a free key (10 requests a day) at https://youtube-transcript.ai/get-api-key
 */

import { createInterface } from 'node:readline'

const ENDPOINT = process.env.YT_TRANSCRIPT_ENDPOINT || 'https://youtube-transcript.ai/mcp'
const KEY = process.env.YT_TRANSCRIPT_KEY || ''
const MAX_RETRIES = 3

if (!KEY) {
  console.error('[youtube-transcript-ai] YT_TRANSCRIPT_KEY is not set. Tools will ask for a key.')
  console.error('[youtube-transcript-ai] Create a free key at https://youtube-transcript.ai/get-api-key')
}

let sessionId = null

function send(message) {
  process.stdout.write(JSON.stringify(message) + '\n')
}

function sendError(id, message) {
  if (id === undefined || id === null) return
  send({ jsonrpc: '2.0', id, error: { code: -32603, message } })
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function forward(line) {
  let message
  try {
    message = JSON.parse(line)
  } catch {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })
    return
  }
  const id = Array.isArray(message) ? undefined : message.id

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    'User-Agent': 'youtube-transcript-ai-stdio/1.0.0',
  }
  if (KEY) headers.Authorization = `Bearer ${KEY}`
  if (sessionId) headers['Mcp-Session-Id'] = sessionId

  for (let attempt = 0; ; attempt++) {
    let res
    try {
      res = await fetch(ENDPOINT, { method: 'POST', headers, body: line })
    } catch (err) {
      sendError(id, `Could not reach ${ENDPOINT}: ${err.message}`)
      return
    }

    // The server allows about 10 requests per 10 seconds and answers a burst with 429.
    if (res.status === 429 && attempt < MAX_RETRIES) {
      const wait = Number(res.headers.get('retry-after')) || 10
      console.error(`[youtube-transcript-ai] Rate limited, retrying in ${wait}s`)
      await sleep(wait * 1000)
      continue
    }

    const sid = res.headers.get('mcp-session-id')
    if (sid) sessionId = sid

    const body = await res.text()
    if (!body.trim()) {
      if (!res.ok) sendError(id, `HTTP ${res.status} from ${ENDPOINT}`)
      return // notifications are answered with 202 and no body
    }

    if ((res.headers.get('content-type') || '').includes('text/event-stream')) {
      for (const event of body.split(/\r?\n\r?\n/)) {
        const data = event
          .split(/\r?\n/)
          .filter((l) => l.startsWith('data:'))
          .map((l) => l.slice(5).trimStart())
          .join('\n')
        if (data) process.stdout.write(data + '\n')
      }
      return
    }

    try {
      send(JSON.parse(body))
    } catch {
      sendError(id, `HTTP ${res.status} from ${ENDPOINT}: ${body.slice(0, 200)}`)
    }
    return
  }
}

// One request at a time: keeps replies in order and stays under the server's rate limit.
let queue = Promise.resolve()
const rl = createInterface({ input: process.stdin })
rl.on('line', (line) => {
  if (!line.trim()) return
  queue = queue.then(() => forward(line))
})
rl.on('close', () => {
  queue.then(() => process.exit(0))
})
