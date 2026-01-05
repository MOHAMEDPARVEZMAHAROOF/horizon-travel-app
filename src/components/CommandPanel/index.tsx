import React, { useState } from 'react';
import { Send, MapPin, Calendar, Bell } from 'lucide-react';
import { VoiceInput } from '../Voice/VoiceInput';
import { Input } from '../UI/Input';
import { Button } from '../UI/Button';
import { CommandHistory } from './History';
import { useStore } from '../../store';

interface CommandPanelProps {
    onSendCommand: (text: string) => void;
    onStartVoice: () => void;
    onStopVoice: () => void;
    voiceState: 'idle' | 'recording' | 'processing' | 'success' | 'error';
    errorMessage?: string;
}

export const CommandPanel = ({
    onSendCommand,
    onStartVoice,
    onStopVoice,
    voiceState,
    errorMessage
}: CommandPanelProps) => {
    const [inputText, setInputText] = useState('');
    const { isProcessing } = useStore();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputText.trim()) {
            onSendCommand(inputText);
            setInputText('');
        }
    };

    const setPreset = (text: string) => {
        setInputText(text);
        // Optional: Auto focus
        const input = document.querySelector('input[type="text"]') as HTMLInputElement;
        if (input) input.focus();
    };

    return (
        <div className="bg-white h-full flex flex-col border-r border-slate-200">
            {/* Top Section: Voice & Input */}
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Voice Command</h2>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-6">
                    <VoiceInput
                        onStart={onStartVoice}
                        onStop={onStopVoice}
                        state={voiceState}
                        errorMessage={errorMessage}
                    />
                </div>

                <div className="flex items-center gap-2 mb-4">
                    <div className="h-px bg-slate-200 flex-1"></div>
                    <span className="text-xs text-slate-400 font-medium uppercase">Or Type</span>
                    <div className="h-px bg-slate-200 flex-1"></div>
                </div>

                <form onSubmit={handleSubmit} className="flex gap-2">
                    <Input
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Where do you want to go?"
                        disabled={isProcessing}
                        className="flex-1"
                    />
                    <Button type="submit" disabled={!inputText.trim() || isProcessing} size="icon">
                        <Send className="w-5 h-5" />
                    </Button>
                </form>

                {/* Quick Actions */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                    <Button variant="outline" size="sm" onClick={() => setPreset("Remind me to visit ")} className="text-xs">
                        <Bell className="w-3 h-3 mr-1" /> Remind
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setPreset("Navigate to ")} className="text-xs">
                        <MapPin className="w-3 h-3 mr-1" /> Navigate
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setPreset("Plan a trip to ")} className="text-xs">
                        <Calendar className="w-3 h-3 mr-1" /> Plan
                    </Button>
                </div>
            </div>

            {/* Bottom Section: History */}
            <div className="flex-1 overflow-hidden flex flex-col p-6">
                <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Command History</h3>
                <CommandHistory />
            </div>
        </div>
    );
};
