import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { CommandPanel } from '../components/CommandPanel';
import { LiveMap } from '../components/Map/LiveMap';
import { Timeline } from '../components/Map/Timeline';
import { startListening, stopListening, speakResponse } from '../services/audio';
// import { sendVoiceCommand } from '../services/n8n'; // Removed N8N dependency
import { callGroqDirect } from '../services/groq';
import { geocodeLocation } from '../services/nominatim';
import { extractLocations, combineLocations } from '../utils/locationParser';
import type { Marker } from '../types';

export const Demo = () => {
    // Local UI State
    const [voiceState, setVoiceState] = useState<'idle' | 'recording' | 'processing' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);

    // Global Store
    const {
        setProcessing,
        addToHistory,
        addMarker,
        preferences,
        mapState,
        setMapState
    } = useStore();

  // Request user geolocation on component mount
    useEffect(() => {
            if ('geolocation' in navigator) {
                      navigator.geolocation.getCurrentPosition(
                                (position) => {
                                              const { latitude, longitude } = position.coords;
                                                        // Add user location marker to map
                                                                  addMarker({
                                                                                id: 'user-location',
                                                                                            type: 'user',
                                                                                                        lat: latitude,
                                                                                                                    lng: longitude,
                                                                                                                                name: 'Your Location'
                                                                                                                                          });
                                                                                                                                                    // Center map on user location
                                                                                                                                                              setMapState((prev) => ({
                                                                                                                                                                            ...prev,
                                                                                                                                                                                        center: { lat: latitude, lng: longitude },
                                                                                                                                                                                                    zoom: 14
                                                                                                                                                                                                              }));
                                                                                                                                                                                                                      },
                                                                                                                                                                                                                              (error) => {
                                                                                                                                                                                                                                          console.log('Geolocation error:', error);
                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                              }, [addMarker, setMapState]);
    // Handling Audio Input
    const handleStartListening = () => {
        setVoiceState('recording');
        setErrorMessage(undefined);
        startListening(
            (text) => {
                stopListening();
                handleCommandProcessing(text);
            },
            () => {
                // optional: handle silence
            },
            (err) => {
                setVoiceState('error');
                setErrorMessage(err.message || "Microphone error");
            }
        );
    };

    const handleStopListening = () => {
        stopListening();
    };

    // Core "Magic" Logic
    const handleCommandProcessing = async (transcript: string) => {
        if (!transcript) {
            setVoiceState('idle');
            return;
        }

        setVoiceState('processing');
        setProcessing(true);

// Call N8N Webhook for Groq processing
      const n8nWebhookUrl = import.meta.env.VITE_N8N_WEBHOOK_VOICE || process.env.REACT_APP_N8N_WEBHOOK_VOICE;
      
      if (!n8nWebhookUrl) {
        setVoiceState('error');
        setErrorMessage('N8N webhook URL not configured');
        return;
      }
      
      console.log('Calling N8N webhook:', n8nWebhookUrl);
      
      const n8nResponse = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript,
          user_id: userId,
          user_lat: currentLocation.lat,
          user_lng: currentLocation.lng,
          language: userPreferences.language,
          timestamp: new Date().toISOString()
        })
      });
      
      if (!n8nResponse.ok) {
        throw new Error(`N8N webhook failed: ${n8nResponse.status}`);
      }
      
      const groqData = await n8nResponse.json();

            // 2. Extract Locations
            const locsFromTranscript = extractLocations(transcript);
            const locsFromResponse = extractLocations(n8nResponse.reply_text);
            const locsFromData: string[] = [];
            if (n8nResponse.location) locsFromData.push(n8nResponse.location);

            const uniqueLocationNames = combineLocations(
                locsFromTranscript,
                locsFromResponse,
                locsFromData
            );

            // 3. Geocode Locations
            const newMarkers: Marker[] = [];

            if (preferences.autoMapMarkings) {
                const geocodePromises = uniqueLocationNames.map(name => geocodeLocation(name));
                const results = await Promise.all(geocodePromises);

                results.forEach((loc, index) => {
                    if (loc) {
                        let type: Marker['type'] = 'waypoint';
                        if (n8nResponse.intent?.toUpperCase().includes('NAVIGATE')) {
                            type = index === results.length - 1 ? 'destination' : 'waypoint';
                        } else {
                            type = 'info';
                        }

                        newMarkers.push({
                            ...loc,
                            id: `marker-${Date.now()}-${index}`,
                            type: type
                        });
                    }
                });
            }

            // 4. Update State
            newMarkers.forEach(m => addMarker(m));

            if (newMarkers.length > 1 && n8nResponse.intent?.includes('NAVIGATE')) {
                setMapState({
                    polyline: {
                        coordinates: newMarkers.map(m => [m.lat, m.lng]),
                        distance: n8nResponse.distance_km ? `${n8nResponse.distance_km} km` : undefined,
                        time: n8nResponse.estimated_time_mins ? `${n8nResponse.estimated_time_mins} min` : undefined
                    }
                });
            }

            // 5. Add to History
            addToHistory({
                id: `cmd-${Date.now()}`,
                timestamp: new Date().toISOString(),
                transcript,
                response: n8nResponse.reply_text,
                intent: n8nResponse.intent || 'GENERAL',
                locationsExtracted: newMarkers,
                status: 'success'
            });
            try {
                

            // 6. Speak Response
            speakResponse(n8nResponse.reply_text, preferences.voice);

            setVoiceState('success');
            setTimeout(() => setVoiceState('idle'), 2000);

        } catch (error: any) {
            console.error("FINAL ERROR CATCH:", error);
            setVoiceState('error');
            setErrorMessage(error.message || "Failed to process command.");

            addToHistory({
                id: `cmd-${Date.now()}`,
                timestamp: new Date().toISOString(),
                transcript,
                response: "Error processing command.",
                intent: 'ERROR',
                locationsExtracted: [],
                status: 'error'
            });
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="flex flex-col md:flex-row h-[calc(100vh-64px)]">
            {/* Left Column: Command Panel */}
            <div className="w-full md:w-[400px] lg:w-[450px] shrink-0 h-full overflow-hidden">
                <CommandPanel
                    onSendCommand={handleCommandProcessing}
                    onStartVoice={handleStartListening}
                    onStopVoice={handleStopListening}
                    voiceState={voiceState}
                    errorMessage={errorMessage}
                />
            </div>

            {/* Right Column: Live Map */}
            <div className="flex-1 h-full bg-slate-100 p-4 relative">
                <LiveMap />
                <Timeline />
            </div>
        </div>
    );
};
