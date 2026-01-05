import axios from 'axios';

const N8N_WEBHOOK_URL = 'https://maninreal.app.n8n.cloud/webhook/voice-transcription';

interface VoicePayload {
    transcript: string;
    user_id: string;
    user_lat?: number;
    user_lng?: number;
    language?: string;
}

interface N8NResponse {
    intent: string;
    action: string;
    location?: string;
    location_coords?: { lat: number; lng: number };
    time?: string;
    reply_text: string;
    distance_km?: string;
    estimated_time_mins?: string;
    error?: string;
}

export const sendVoiceCommand = async (payload: VoicePayload): Promise<N8NResponse> => {
    try {
        const response = await axios.post(N8N_WEBHOOK_URL, {
            ...payload,
            timestamp: new Date().toISOString(),
        });
        return response.data;
    } catch (error) {
        console.error('N8N Webhook failed:', error);
        throw new Error('Failed to process voice command');
    }
};
