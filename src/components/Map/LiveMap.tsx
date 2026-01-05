
import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useStore } from '../../store';
import type { Marker as MarkerType } from '../../types';

// Fix for default Leaflet marker icons in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons
const createCustomIcon = (color: string) => {
    // We can use a colored svg or similar. For now using a simple approach or filters.
    // A robust way uses divIcon or custom images.
    // Let's use a simple colored pin SVG for this demo to ensure it looks premium.
    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="
          background-color: ${color};
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 12px;
        "></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
};

const MapUpdater = () => {
    const map = useMap();
    const { mapState } = useStore();

    useEffect(() => {
        if (mapState.markers.length > 0) {
            const bounds = L.latLngBounds(mapState.markers.map(m => [m.lat, m.lng]));
            map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15, animate: true });
        } else {
            map.setView(mapState.center, mapState.zoom);
        }
    }, [mapState.markers, mapState.center, mapState.zoom, map]);

    return null;
};

export const LiveMap = () => {
    const { mapState } = useStore();

    const getMarkerColor = (type?: string) => {
        switch (type) {
            case 'start': return '#22C55E'; // Green
            case 'destination': return '#EF4444'; // Red
            case 'waypoint': return '#3B82F6'; // Blue
            case 'info': return '#FBBF24'; // Yellow
            default: return '#3B82F6';
        }
    };

    return (
        <div className="h-full w-full rounded-xl overflow-hidden shadow-inner border border-slate-200 relative z-0">
            <MapContainer
                center={mapState.center}
                zoom={mapState.zoom}
                scrollWheelZoom={true}
                className="h-full w-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapUpdater />

                {mapState.markers.map((marker) => (
                    <Marker
                        key={marker.id}
                        position={[marker.lat, marker.lng]}
                        icon={createCustomIcon(getMarkerColor(marker.type))}
                    >
                        <Popup>
                            <div className="font-semibold">{marker.name}</div>
                            {marker.displayName && <div className="text-xs text-slate-500">{marker.displayName}</div>}
                            <div className="text-xs uppercase mt-1 px-1 py-0.5 rounded bg-slate-100 inline-block">
                                {marker.type || 'Location'}
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {mapState.polyline && (
                    <Polyline
                        positions={mapState.polyline.coordinates}
                        pathOptions={{ color: '#3B82F6', weight: 4, opacity: 0.7, dashArray: '10, 10' }} // Dashed for style/demo
                    />
                )}

            </MapContainer>
        </div>
    );
};
