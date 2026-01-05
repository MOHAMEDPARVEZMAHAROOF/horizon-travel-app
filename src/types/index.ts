export type Location = {
    name: string;
    lat: number;
    lng: number;
    displayName?: string;
    source: 'transcript' | 'response' | 'parsing';
    type?: 'start' | 'destination' | 'waypoint' | 'info';
};

export type Marker = Location & {
    id: string;
};

export type CommandHistoryItem = {
    id: string;
    timestamp: string;
    transcript: string;
    response: string;
    intent: string;
    locationsExtracted: Location[];
    status: 'success' | 'error';
};

export type UserPreferences = {
    language: 'en' | 'hi' | 'pa';
    voice: 'male' | 'female';
    theme: 'light' | 'dark' | 'auto';
    autoMapMarkings: boolean;
    customGroqApiKey?: string;
};

export type MapState = {
    markers: Marker[];
    polyline: {
        coordinates: [number, number][];
        distance?: string;
        time?: string;
    } | null;
    center: [number, number];
    zoom: number;
};
