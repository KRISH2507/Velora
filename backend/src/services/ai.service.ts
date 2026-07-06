import { GoogleGenerativeAI } from '@google/generative-ai';

export class GeminiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GeminiError';
  }
}

export async function callGemini(
  systemPrompt: string,
  userPrompt: string
): Promise<unknown> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new GeminiError('GEMINI_API_KEY is not configured');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash-lite',
    systemInstruction: systemPrompt,
    generationConfig: {
      responseMimeType: 'application/json',
    },
  });

  let text: string;
  try {
    const result = await model.generateContent(userPrompt);
    text = result.response.text();
  } catch (err) {
    throw new GeminiError(
      err instanceof Error ? err.message : 'Gemini API request failed'
    );
  }

  if (!text?.trim()) {
    throw new GeminiError('Empty response from Gemini');
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new GeminiError('Gemini response was not valid JSON');
  }
}
