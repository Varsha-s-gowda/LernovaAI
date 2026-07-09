import OpenAI from 'openai';

export function getAIClient() {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openAIKey = process.env.OPENAI_API_KEY;

  if (geminiKey && geminiKey !== 'your_gemini_api_key' && geminiKey.trim() !== '') {
    return {
      client: new OpenAI({
        apiKey: geminiKey,
        baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/'
      }),
      model: 'gemini-2.5-flash',
      isConfigured: true
    };
  }

  if (openAIKey && openAIKey !== 'your_openai_api_key' && openAIKey.trim() !== '') {
    return {
      client: new OpenAI({
        apiKey: openAIKey
      }),
      model: 'gpt-4o-mini',
      isConfigured: true
    };
  }

  return {
    client: new OpenAI({ apiKey: 'dummy_key' }),
    model: 'gpt-4o-mini',
    isConfigured: false
  };
}
