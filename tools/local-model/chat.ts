// Asks a llama.cpp server (or anything with OpenAI's chat API) for one reply, which may call tools.

export type ToolCall = { id: string; name: string; input: string }
// Thinking goes back with the reply it led to, so the model needn't work the same things out again.
export type Message =
  | { role: 'system' | 'user'; content: string }
  | { role: 'assistant'; content: string; thinking: string; calls: ToolCall[] }
  | { role: 'tool'; id: string; content: string }
export type Schema = { [key: string]: unknown }
export type Tool = { name: string; description: string; parameters: Schema }
export type ChatReply =
  // Used is how much of the context the conversation fills, in tokens.
  | { kind: 'message'; text: string; thinking: string; calls: ToolCall[]; used: number }
  // It ran out of tokens or time, so asking again may work.
  | { kind: 'unfinished'; reason: string }
  // The server is down or refused the request, so nothing else will work either.
  | { kind: 'unreachable'; reason: string }
export type Exchange = { reply: ChatReply; read: number; written: number; seconds: number }
export type ModelServer = { url: string }
// How long to think first. Qwen knows these two and xhigh.
export type Effort = 'low' | 'high'

// The most one reply can take. Leave this much of the context free.
export const MAX_REPLY_TOKENS = 20_000
// What Qwen suggests with thinking on.
const TEMPERATURE = 1
// Under the 300 seconds that Node's fetch waits for a response to start.
const TIMEOUT_MS = 280_000

const field = (value: unknown, key: string): unknown =>
  typeof value === 'object' && value !== null ? Object.entries(value).find(([name]) => name === key)?.[1] : undefined
const text = (value: unknown): string => typeof value === 'string' ? value : ''
const number = (value: unknown): number => typeof value === 'number' ? value : 0

const wire = (message: Message): Schema => {
  switch (message.role) {
    case 'system': case 'user': return message
    case 'tool': return { role: 'tool', tool_call_id: message.id, content: message.content }
    case 'assistant': return {
      role: 'assistant',
      content: message.content,
      reasoning_content: message.thinking,
      ...message.calls.length ? { tool_calls: message.calls.map(({ id, name, input }) => ({ id, type: 'function', function: { name, arguments: input } })) } : {},
    }
  }
}

const callFrom = (value: unknown, index: number): ToolCall => ({
  id: text(field(value, 'id')) || `call_${index}`,
  name: text(field(field(value, 'function'), 'name')),
  input: text(field(field(value, 'function'), 'arguments')),
})

const exchange = (body: unknown): Omit<Exchange, 'seconds'> => {
  const choices = field(body, 'choices'), usage = field(body, 'usage')
  const choice: unknown = Array.isArray(choices) ? choices[0] : undefined
  const message = field(choice, 'message'), calls = field(message, 'tool_calls'), finish = text(field(choice, 'finish_reason'))
  const read = number(field(usage, 'prompt_tokens')), written = number(field(usage, 'completion_tokens'))
  if (finish !== 'stop' && finish !== 'tool_calls') {
    return { reply: { kind: 'unfinished', reason: `it stopped early (${finish || 'no reply'}): ${text(field(message, 'reasoning_content')).slice(-2000)}` }, read, written }
  }
  return {
    reply: {
      kind: 'message',
      text: text(field(message, 'content')),
      thinking: text(field(message, 'reasoning_content')),
      calls: Array.isArray(calls) ? calls.map(callFrom) : [],
      used: read + written,
    },
    read,
    written,
  }
}

const failed = (reply: ChatReply): Omit<Exchange, 'seconds'> => ({ reply, read: 0, written: 0 })

const ask = async (server: ModelServer, messages: Message[], tools: Tool[], effort: Effort): Promise<Omit<Exchange, 'seconds'>> => {
  const response = await fetch(`${server.url}/v1/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: JSON.stringify({
      messages: messages.map(wire),
      tools: tools.map(tool => ({ type: 'function', function: tool })),
      parallel_tool_calls: true,
      max_tokens: MAX_REPLY_TOKENS,
      temperature: TEMPERATURE,
      // Qwen reads the first, Gemma the second.
      chat_template_kwargs: { reasoning_effort: effort, enable_thinking: true },
    }),
  })
  if (response.ok) return exchange(await response.json())
  const reason = `HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`
  // One bad conversation says nothing about the rest: it outgrew the server, or a tool call came out garbled.
  return failed({ kind: response.status === 400 || /context|parse/i.test(reason) ? 'unfinished' : 'unreachable', reason })
}

const failure = (error: unknown): ChatReply => {
  if (error instanceof Error && error.name === 'TimeoutError') return { kind: 'unfinished', reason: 'it took too long' }
  return { kind: 'unreachable', reason: error instanceof Error ? `${error.message} ${String(error.cause ?? '')}` : String(error) }
}

export const chat = async (server: ModelServer, messages: Message[], tools: Tool[], effort: Effort): Promise<Exchange> => {
  const started = Date.now()
  const got = await ask(server, messages, tools, effort).catch((error: unknown) => failed(failure(error)))
  return { ...got, seconds: Math.round((Date.now() - started) / 100) / 10 }
}
