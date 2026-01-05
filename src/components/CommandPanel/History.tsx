import React from 'react';
import { useStore } from '../../store';
import { MapPin, Clock, CheckCircle } from 'lucide-react';
import { cn } from '../UI/Button';

export const CommandHistory = () => {
    const { history } = useStore();

    if (history.length === 0) {
        return (
            <div className="text-center py-8 text-slate-400">
                <p className="text-sm">No commands yet. Try speaking!</p>
            </div>
        );
    }

    return (
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {history.map((item) => (
                <div key={item.id} className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className={cn("text-xs font-bold px-2 py-0.5 rounded-full", item.status === 'success' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
                            {item.status === 'success' ? 'Success' : 'Error'}
                        </div>
                    </div>

                    <p className="text-sm font-medium text-slate-800 mb-1">"{item.transcript}"</p>
                    <p className="text-sm text-slate-600 italic bg-slate-50 p-2 rounded border border-slate-100">AI: {item.response}</p>

                    {item.locationsExtracted.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            {item.locationsExtracted.map((loc, idx) => (
                                <span key={idx} className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-100">
                                    <MapPin className="w-3 h-3" />
                                    {loc.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};
