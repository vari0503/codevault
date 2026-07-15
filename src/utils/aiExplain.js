export async function explainSnippet(snippet) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  if (!apiKey) throw new Error('Missing key');
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + apiKey
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: 'Explain this ' + snippet.lang + ' code in 3-5 sentences: ' + snippet.code }],
      max_tokens: 400
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || 'failed');
  return data?.choices?.[0]?.message?.content || 'No explanation.';
}
