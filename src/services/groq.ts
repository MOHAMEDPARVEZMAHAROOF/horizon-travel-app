import axios from 'axios';

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

// This is a direct Groq service in case we want to bypass N8N or if user provides a custom key.
// The primary flow uses N8N, so this is secondary/fallback.

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const callGroqDirect = async (
    message: string,
    apiKey: string,
    model: string = 'llama3-8b-8192'
) => {
    try {
        const response = await axios.post(
            GROQ_API_URL,
            {
                model: model,
                messages: [
                    {
                        role: 'system',
                        content: `You are Hey Horizon, a helpful AI assistant. 
            Identify the user's intent (NAVIGATE, REMINDER, GENERAL_CHAT) and any locations mentioned.
            Reply in JSON format:
            {
              "intent": "string",
              "reply_text": "string",
              "action": "string", 
              "locations": ["string"]
            }
            Keep the reply_text natural and helpful.`,
                    },
                    {
                        role: 'user',
                        content: message,
                    },
                ],
                response_format: { type: 'json_object' },
            },
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
            }
        );

        return JSON.parse(response.data.choices[0].message.content);
    } catch (error) {
        console.error('Groq Direct API failed:', error);
        throw error;
    }
};
