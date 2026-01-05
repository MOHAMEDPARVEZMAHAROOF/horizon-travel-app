import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MapState, UserPreferences, CommandHistoryItem, Marker, Location } from '../types';

interface AppState {
    // Map State
    mapState: MapState;
    setMapState: (state: Partial<MapState>) => void;
    addMarker: (marker: Marker) => void;
    clearMap: () => void;

    // User Preferences
    preferences: UserPreferences;
    setPreferences: (prefs: Partial<UserPreferences>) => void;

    // History
    history: CommandHistoryItem[];
    addToHistory: (item: CommandHistoryItem) => void;
    clearHistory: () => void;

    // UI State
    isMicRecording: boolean;
    setMicRecording: (isRecording: boolean) => void;
    isProcessing: boolean;
    setProcessing: (isProcessing: boolean) => void;
}

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            // Initial Map State
            mapState: {
                markers: [],
                polyline: null,
                center: [28.7041, 77.1025], // Delhi
                zoom: 13,
            },
            setMapState: (newState) =>
                set((state) => ({ mapState: { ...state.mapState, ...newState } })),
            addMarker: (marker) =>
                set((state) => ({
                    mapState: {
                        ...state.mapState,
                        markers: [...state.mapState.markers, marker],
                    },
                })),
            clearMap: () =>
                set((state) => ({
                    mapState: {
                        ...state.mapState,
                        markers: [],
                        polyline: null,
                    },
                })),

            // Initial Preferences
            preferences: {
                language: 'en',
                voice: 'female',
                theme: 'auto',
                autoMapMarkings: true,
            },
            setPreferences: (newPrefs) =>
                set((state) => ({ preferences: { ...state.preferences, ...newPrefs } })),

            // History
            history: [],
            addToHistory: (item) =>
                set((state) => ({ history: [item, ...state.history].slice(0, 50) })),
            clearHistory: () => set({ history: [] }),

            // UI State
            isMicRecording: false,
            setMicRecording: (isRecording) => set({ isMicRecording: isRecording }),
            isProcessing: false,
            setProcessing: (isProcessing) => set({ isProcessing: isProcessing }),
        }),
        {
            name: 'hey-horizon-storage',
            partialize: (state) => ({ preferences: state.preferences, history: state.history }), // Only persist prefs and history
        }
    )
);
