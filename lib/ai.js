// Every AI feature on the site (Ask AI, fit check, case room) calls its model through here.
// Free Groq models come first (GROQ_API_KEY). Google Gemini is only a backup, used when
// there is no Groq key or Groq cannot answer.
import { GoogleGenAI } from '@google/genai';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];
// If Google retires the pinned model (404), its "latest Flash" alias is tried.
const GEMINI_MODELS = ['gemini-2.5-flash', 'gemini-flash-latest'];

export const hasModel = () => Boolean(process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY);

// gpt-oss sometimes writes citations as 【S:id】.
const tidy = (text) => String(text || '').replace(/【/g, '[').replace(/】/g, ']').trim();

async function askGroq({ system, turns, maxTokens, temperature, json }) {
  let failure;
  for (const model of GROQ_MODELS) {
    try {
      const res = await fetch(GROQ_URL, {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          messages: [{ role: 'system', content: system }, ...turns],
          temperature,
          max_completion_tokens: maxTokens,
          reasoning_effort: 'low',
          include_reasoning: false,
          ...(json && { response_format: { type: 'json_object' } }),
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 300)}`);
      const text = tidy((await res.json())?.choices?.[0]?.message?.content);
      if (!text) throw new Error('empty answer');
      return text;
    } catch (err) {
      console.error('Groq error:', model, err);
      failure = err;
    }
  }
  throw failure;
}

// `quick` keeps Gemini 2.5 answers short and fast. Newer models set that differently.
async function askGemini({ system, turns, maxTokens, temperature, json, quick }) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const contents = turns.map((t) => ({ role: t.role === 'assistant' ? 'model' : 'user', parts: [{ text: t.content }] }));
  let failure;
  for (const model of GEMINI_MODELS) {
    try {
      const res = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: system,
          temperature,
          ...(json && { responseMimeType: 'application/json' }),
          ...(quick && model === GEMINI_MODELS[0] && { maxOutputTokens: maxTokens, thinkingConfig: { thinkingBudget: 0 } }),
        },
      });
      return tidy(res.text);
    } catch (err) {
      if (err?.status !== 404) throw err;
      failure = err;
    }
  }
  throw failure;
}

export const BUSY = 'The AI guide has had a lot of questions just now. Please try again in a few minutes.';

// An error with `busy` set means Groq's free limit was reached and no backup answered.
export async function ask(options) {
  if (!process.env.GROQ_API_KEY) return askGemini(options);
  try {
    return await askGroq(options);
  } catch (err) {
    const busy = /^429\b/.test(err?.message);
    if (!process.env.GEMINI_API_KEY) throw Object.assign(err, { busy });
    try {
      return await askGemini(options);
    } catch (backup) {
      throw Object.assign(backup, { busy });
    }
  }
}
