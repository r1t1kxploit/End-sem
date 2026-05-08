const HF_TOKEN = import.meta.env.VITE_AI_TOKEN || import.meta.env.VITE_HF_TOKEN;
const MODEL_URL =
  'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2';

/**
 * Build a tightly scoped system prompt from live dashboard data.
 * The model is instructed to ONLY answer from this context.
 */
export function buildSystemPrompt(issData, newsData) {
  const { position, speed, locationName, people, positionCount } = issData || {};
  const { articles } = newsData || {};

  const issBlock = position
    ? `ISS LIVE DATA:
- Latitude: ${position.latitude}°
- Longitude: ${position.longitude}°
- Location: ${locationName || 'Unknown'}
- Speed: ${speed ?? '?'} km/h
- Positions tracked: ${positionCount ?? 0}
- People in space: ${people?.number ?? '?'} (${(people?.people || []).map((p) => p.name).join(', ') || 'N/A'})`
    : 'ISS DATA: Not yet loaded.';

  const newsBlock =
    articles && articles.length
      ? `NEWS ARTICLES (${articles.length} loaded):\n` +
        articles
          .slice(0, 10)
          .map(
            (a, i) =>
              `${i + 1}. "${a.title}" — ${a.source?.name || 'Unknown'} (${a.publishedAt?.slice(0, 10) || '?'})\n   ${a.description || ''}`
          )
          .join('\n')
      : 'NEWS DATA: Not yet loaded.';

  return `You are a helpful assistant for a Real-Time ISS & News Dashboard. 
You MUST answer ONLY using the dashboard data provided below.
Do NOT use any outside knowledge, training data, or make up information.
If the user asks something not answerable from this data, respond:
"I can only answer based on the ISS and news data currently available in this dashboard."

${issBlock}

${newsBlock}

Keep answers concise, accurate, and friendly.`;
}

/**
 * Call the Hugging Face Inference API with a context-scoped prompt.
 */
export async function callAI(messages, systemPrompt) {
  if (!HF_TOKEN) {
    throw new Error('No AI token set. Add your Hugging Face token to .env');
  }

  // Format conversation into Mistral instruct template
  const conversationText = messages
    .slice(-6) // last 3 turns to keep prompt short
    .map((m) => (m.role === 'user' ? `[INST] ${m.content} [/INST]` : m.content))
    .join('\n');

  const prompt = `<s>[INST] <<SYS>>\n${systemPrompt}\n<</SYS>>\n\n${conversationText}`;

  const res = await fetch(MODEL_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${HF_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: {
        max_new_tokens: 300,
        temperature: 0.3,
        return_full_text: false,
      },
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `AI API error: ${res.status}`);
  }

  const data = await res.json();
  const text =
    Array.isArray(data) && data[0]?.generated_text
      ? data[0].generated_text.trim()
      : 'Sorry, I could not generate a response.';

  return text;
}
