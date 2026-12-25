import { serverClient } from './_lib/supabase.js'

// Free models only: a paid one here would be billed. They stall or saturate often, hence the second attempt.
const ATTEMPTS = [
  { models: ['prime-intellect/intellect-4:free', 'google/gemma-4-31b-it:free'], timeout: 15000 },
  { models: ['openrouter/free'], timeout: 30000 },
]

function parseModelJson(text) {
  const cleaned = text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  return JSON.parse(cleaned)
}

async function callModel(system, prompt, maxTokens) {
  let lastError
  for (const attempt of ATTEMPTS) {
    try {
      return await requestModel(attempt, system, prompt, maxTokens)
    } catch (error) {
      if (error.message === 'AI_NOT_CONFIGURED') throw error
      console.error('AI attempt failed', attempt.models[0], error.message)
      lastError = error
    }
  }
  throw lastError
}

async function requestModel({ models, timeout }, system, prompt, maxTokens) {
  // Own OpenRouter key on purpose: OmniRoute would share its free quota with the NEXO panel.
  const key = process.env.OPENROUTER_API_KEY
  if (!key) throw new Error('AI_NOT_CONFIGURED')

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      models,
      messages: [{ role: 'system', content: system }, { role: 'user', content: prompt }],
      max_tokens: maxTokens,
      reasoning: { effort: 'low' }, // some free models reject disabling it
      temperature: 0.2,
      response_format: { type: 'json_object' },
    }),
    signal: AbortSignal.timeout(timeout),
  })
  if (!response.ok) {
    console.error('AI provider error', response.status, (await response.text()).slice(0, 500))
    throw new Error('AI_PROVIDER_ERROR')
  }
  const payload = await response.json()
  console.log('AI model', payload.model, payload.usage?.completion_tokens)
  const content = payload.choices?.[0]?.message?.content
  if (typeof content !== 'string') throw new Error('AI_INVALID_RESPONSE')
  return parseModelJson(content)
}

async function handler(request) {
  const headers = new Headers({ 'Cache-Control': 'no-store' })
  const json = (body, status = 200) => Response.json(body, { status, headers })
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)
  const origin = request.headers.get('origin')
  if (origin && new URL(origin).origin !== new URL(request.url).origin) return json({ error: 'Forbidden.' }, 403)

  let body
  try { body = await request.json() } catch { return json({ error: 'Invalid request.' }, 400) }
  const { action, topic, language = 'en' } = body ?? {}
  if (!topic || typeof topic !== 'object' || typeof topic.title !== 'string' || topic.title.length > 180) {
    return json({ error: 'Invalid lesson.' }, 400)
  }

  try {
    const auth = serverClient(request, headers)
    const { data, error } = await auth.auth.getUser()
    if (error || !data?.user) return json({ error: 'Sign in to use AI lesson checks.' }, 401)
  } catch {
    return json({ error: 'Could not verify your session.' }, 401)
  }

  const lesson = [topic.title, topic.overview, topic.theory, ...(topic.concepts ?? []), ...(topic.objectives ?? [])]
    .filter((part) => typeof part === 'string')
    .join('\n')
    .slice(0, 12000)
  if (!lesson.trim()) return json({ error: 'This lesson does not have enough content to assess yet.' }, 422)
  const lang = language === 'es' ? 'Spanish' : 'English'

  try {
    if (action === 'evaluate-answer') {
      const { prompt, answer } = body
      if (typeof prompt !== 'string' || prompt.length > 1000 || typeof answer !== 'string' || answer.length > 8000) {
        return json({ error: 'Invalid answer.' }, 400)
      }
      if (answer.trim().split(/\s+/).filter(Boolean).length < 50) return json({ error: 'Write at least 50 words.' }, 422)
      const result = await callModel(
        `Evaluate a student's IT explanation against the lesson. Be fair, use only the lesson facts, and respond in ${lang}. Return JSON only.`,
        `Assess whether the answer demonstrates a correct understanding of the prompt. Give score 0-100, correct true only when the core idea is accurate (score >= 70), and concise constructive feedback. Schema: {"score":0,"correct":false,"feedback":"..."}.\nLesson:\n${lesson}\n\nQuestion:\n${prompt}\n\nStudent answer:\n${answer}`,
        2000, // room for free models that reason anyway
      )
      if (!Number.isFinite(result?.score) || typeof result?.correct !== 'boolean' || typeof result?.feedback !== 'string') {
        return json({ error: 'The AI returned an invalid assessment. Try again.' }, 502)
      }
      const score = Math.max(0, Math.min(100, Math.round(result.score)))
      return json({ score, correct: score >= 70, feedback: result.feedback.slice(0, 1200) })
    }
    return json({ error: 'Unknown action.' }, 400)
  } catch (error) {
    const reason = error instanceof Error ? error.message : ''
    console.error('AI assessment failed', reason)
    if (reason === 'AI_NOT_CONFIGURED') return json({ error: 'AI assessment is not configured on this deployment.' }, 503)
    return json({ error: 'Could not complete the AI assessment. Try again later.' }, 502)
  }
}

// Web Request/Response handler (a plain default function gets the legacy Node req/res).
export default { fetch: handler }
