import axios from 'axios';

// Use environment variables for webhook URLs
const N8N_WEBHOOK_VOICE = import.meta.env.VITE_N8N_WEBHOOK_VOICE || '';

export interface VoicePayload {
  transcript: string;
  user_id: string;
  user_lat?: number;
  user_lng?: number;
  language?: string;
}

export interface N8NResponse {
  intent: string;
  action: string;
  location?: string;
  location_coords?: { lat: number; lng: number };
  time?: string;
  date?: string;
  reply_text: string;
  distance_km?: string;
  estimated_time_mins?: string;
  error?: string | null;
}

export const sendVoiceCommand = async (payload: VoicePayload): Promise<N8NResponse> => {
  try {
    const response = await axios.post(N8N_WEBHOOK_VOICE, payload);
    return response.data;
  } catch (error) {
    console.error('N8N webhook error:', error);
    throw new Error('Failed to process voice command');
  }
};
