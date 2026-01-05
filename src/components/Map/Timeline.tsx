import React from 'react';
import { useStore } from '../../store';
import { Clock, MapPin } from 'lucide-react';

export const Timeline = () => {
    const { mapState } = useStore();
    const { markers, polyline } = mapState;

    if (markers.length < 2 || !polyline) return null;

    return (
        <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg border border-slate-200 z-[1000] overflow-x-auto">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Journey Timeline</h3>
                <div className="flex gap-4 text-xs font-medium text-slate-600">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {polyline.time || "Calculating..."}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {polyline.distance || "Calculating..."}</span>
                </div>
            </div>

            <div className="flex items-center gap-2 min-w-max">
                {markers.map((marker, idx) => (
                    <div key={marker.id} className="flex items-center">
                        <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm
                                ${marker.type === 'start' ? 'bg-green-500' :
                                    marker.type === 'destination' ? 'bg-red-500' :
                                        'bg-blue-500'}`}>
                                {idx + 1}
                            </div>
                            <span className="text-xs font-medium mt-1 max-w-[80px] truncate" title={marker.name}>{marker.name}</span>
                        </div>

                        {idx < markers.length - 1 && (
                            <div className="h-0.5 w-12 bg-slate-300 mx-2 dashed"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
