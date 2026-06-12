export async function explainSnippet(snippet) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Missing VITE_GEMINI_API_KEY. Add it to your .env file.");
  }

  const prompt = `You are a friendly CS tutor. Explain this code snippet clearly in 3-5 sentences.
Mention what it does, key concepts or algorithms used, and time/space complexity if relevant.
Be specific to the actual code shown. Do not use markdown formatting.

Language: ${snippet.lang}
Title: ${snippet.title}

Code:
${snippet.code}`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 400, temperature: 0.7 },
      }),
    }
  );

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || "Gemini API request failed");
  }

  const data = await response.json();
  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text || "No explanation returned."
  );
}