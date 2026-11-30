import { env } from '../config/env';

/**
 * Minimal LLM gateway for free-tier providers (Groq, OpenRouter) using built-in fetch.
 * Optional: tests never depend on it. Used by scripts/explain-failures.ts.
 * Both providers speak the OpenAI chat-completions format, so one function covers both.
 */
const PROVIDERS = {
  groq: {
    url: 'https://api.groq.com/openai/v1/chat/completions',
    model: 'llama-3.3-70b-versatile',
    key: () => env.ai.groqKey,
  },
  openrouter: {
    url: 'https://openrouter.ai/api/v1/chat/completions',
    model: 'meta-llama/llama-3.3-70b-instruct:free',
    key: () => env.ai.openrouterKey,
  },
} as const;

type ProviderName = keyof typeof PROVIDERS;

export function aiConfigured(): boolean {
  return Object.values(PROVIDERS).some((p) => Boolean(p.key()));
}

export async function askLLM(prompt: string, system = 'You are a senior QA engineer. Be brief and concrete.'): Promise<string> {
  const preferred = (env.ai.provider in PROVIDERS ? env.ai.provider : 'groq') as ProviderName;
  const order: ProviderName[] = [preferred, ...(Object.keys(PROVIDERS) as ProviderName[]).filter((n) => n !== preferred)];

  const errors: string[] = [];
  for (const name of order) {
    const p = PROVIDERS[name];
    const key = p.key();
    if (!key) continue;
    try {
      const res = await fetch(p.url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: p.model,
          temperature: 0.2,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: prompt },
          ],
        }),
      });
      if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
      const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      return data.choices?.[0]?.message?.content?.trim() ?? '';
    } catch (e) {
      errors.push(`${name}: ${(e as Error).message.slice(0, 200)}`);
    }
  }
  throw new Error(errors.length ? `All AI providers failed → ${errors.join(' | ')}` : 'No AI key set (GROQ_API_KEY or OPENROUTER_API_KEY).');
}
