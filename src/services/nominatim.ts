import axios from 'axios';
import type { Location } from '../types';

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org/search';

export const geocodeLocation = async (locationName: string): Promise<Location | null> => {
    try {
        const response = await axios.get(NOMINATIM_BASE_URL, {
            params: {
                q: locationName,
                format: 'json',
                limit: 1,
                addressdetails: 1,
            },
            headers: {
                'User-Agent': 'Hey Horizon App', // Required by Nominatim
            },
        });

        if (response.data && response.data.length > 0) {
            const result = response.data[0];
            return {
                name: locationName,
                lat: parseFloat(result.lat),
                lng: parseFloat(result.lon),
                displayName: result.display_name,
                source: 'parsing', // Default source
            };
        }

        return null;
    } catch (error) {
        console.error(`Geocoding failed for ${locationName}:`, error);
        return null;
    }
};
