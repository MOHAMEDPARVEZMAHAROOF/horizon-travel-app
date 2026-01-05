import React, { useState } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';

interface VoiceInputProps {
    onStart: () => void;
    onStop: () => void;
    state: 'idle' | 'recording' | 'processing' | 'success' | 'error';
    errorMessage?: string;
}

export const VoiceInput = ({ onStart, onStop, state, errorMessage }: VoiceInputProps) => {
    const isRecording = state === 'recording';
    const isProcessing = state === 'processing';
    const isError = state === 'error';
    const isSuccess = state === 'success';

    const handleClick = () => {
        if (isRecording) {
            onStop();
        } else if (state === 'idle' || isError || isSuccess) {
            onStart();
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-6">
            <button
                onClick={handleClick}
                disabled={isProcessing}
                className={clsx(
                    "relative flex items-center justify-center w-24 h-24 rounded-full transition-all duration-300 shadow-lg",
                    {
                        'bg-slate-100 hover:bg-slate-200 text-slate-700 border-4 border-slate-300': state === 'idle',
                        'bg-red-500 text-white border-4 border-red-600 shadow-red-200': isRecording,
                        'bg-yellow-400 text-white border-4 border-yellow-500 animate-pulse': isProcessing,
                        'bg-green-500 text-white border-4 border-green-600': isSuccess,
                        'bg-red-100 text-red-600 border-4 border-red-200': isError,
                    }
                )}
            >
                {/* Animated Waves for Recording */}
                {isRecording && (
                    <>
                        <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping"></span>
                        <span className="absolute inline-flex h-32 w-32 rounded-full border border-red-400 opacity-50 animate-pulse"></span>
                    </>
                )}

                {isProcessing ? (
                    <Loader2 className="w-10 h-10 animate-spin" />
                ) : isRecording ? (
                    <Mic className="w-10 h-10 animate-pulse" />
                ) : (
                    <Mic className="w-10 h-10" />
                )}
            </button>

            <div className="mt-6 text-center h-8">
                {state === 'idle' && <p className="text-slate-500 font-medium">Click to Speak</p>}
                {isRecording && <p className="text-red-500 font-bold animate-pulse">Listening...</p>}
                {isProcessing && <p className="text-yellow-600 font-medium">Processing...</p>}
                {isSuccess && <p className="text-green-600 font-bold">Done!</p>}
                {isError && (
                    <div className="text-red-500 text-sm">
                        <p className="font-bold">Error</p>
                        <p className="text-xs">{errorMessage || "Something went wrong"}</p>
                    </div>
                )}
            </div>
        </div>
    );
};
