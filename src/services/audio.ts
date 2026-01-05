// Web Speech API Wrapper

// Check for browser support
const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export const isSpeechRecognitionSupported = () => !!SpeechRecognition;

let recognition: any = null;

export const startListening = (
    onResult: (text: string) => void,
    onEnd: () => void,
    onError: (error: any) => void,
    lang: string = 'en-US'
) => {
    if (!isSpeechRecognitionSupported()) {
        onError('Speech recognition not supported');
        return;
    }

    if (recognition) {
        recognition.abort();
    }

    recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onResult(transcript);
    };

    recognition.onspeechend = () => {
        recognition.stop();
    };

    recognition.onend = () => {
        onEnd();
        recognition = null;
    };

    recognition.onerror = (event: any) => {
        onError(event.error);
    };

    recognition.start();
};

export const stopListening = () => {
    if (recognition) {
        recognition.stop();
    }
};

export const speakResponse = (text: string, voiceName?: string) => {
    if (!window.speechSynthesis) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    if (voiceName) {
        const selectedVoice = voices.find((v) => v.name.includes(voiceName) || v.name === voiceName);
        if (selectedVoice) utterance.voice = selectedVoice;
    }

    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
};
