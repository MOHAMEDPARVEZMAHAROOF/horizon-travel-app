export const extractLocations = (text: string): string[] => {
    if (!text) return [];

    const locations: string[] = [];

    // Simple Regex patterns to catch common prepositions indicating location
    // Note: This is a basic heuristic. Real NLP would be better but expensive in-browser without a library.
    // We rely heavily on the LLM response to assist with this, but this regex captures obvious user intent.
    const patterns = [
        /to\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/g, // "to [Location]"
        /at\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/g, // "at [Location]"
        /in\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/g, // "in [Location]"
        /near\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/g, // "near [Location]"
        /visit\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/g, // "visit [Location]"
        /from\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/g, // "from [Location]"
    ];

    patterns.forEach((pattern) => {
        let match;
        while ((match = pattern.exec(text)) !== null) {
            if (match[1] && match[1].length > 2) {
                // Filter out common false positives if needed
                const candidate = match[1];
                if (!['The', 'A', 'An', 'My', 'Your', 'His', 'Her'].includes(candidate)) {
                    locations.push(candidate);
                }
            }
        }
    });

    return Array.from(new Set(locations));
};

export const combineLocations = (
    transcriptLocs: string[],
    responseLocs: string[],
    parsedLocs: string[]
): string[] => {
    const combined = [...transcriptLocs, ...responseLocs, ...parsedLocs];
    // Deduplicate case-insensitive
    const unique = combined.reduce((acc: string[], current) => {
        const x = acc.find((item) => item.toLowerCase() === current.toLowerCase());
        if (!x) {
            return acc.concat([current]);
        } else {
            return acc;
        }
    }, []);

    return unique;
};
