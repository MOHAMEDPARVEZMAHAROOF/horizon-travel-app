import React from 'react';

export const FAQ = () => {
    const faqs = [
        {
            question: "Do I have to say 'Navigate'? What if I just ask about a place?",
            answer: "No need! Say anything about a location and it appears on the map. Even if you just ask 'Tell me about Paris', Paris automatically marks on the map. Our auto-detection works for all mentions."
        },
        {
            question: "Can the app recognize multiple locations in one command?",
            answer: "Absolutely! Say 'I want to visit Taj Mahal in Agra, then Delhi, then Jaipur' and all three locations appear on the map with a complete route. One command, multiple stops."
        },
        {
            question: "Is my data private when locations are marked?",
            answer: "Yes. Geolocation data stays on your device. Nominatim (our geocoder) is free and respects privacy. We don't track your routes without consent."
        },
        {
            question: "What languages are supported for location names?",
            answer: "Currently: English, Hindi (हिंदी), Punjabi (ਪੰਜਾਬੀ). You can speak in any language and mention locations in that language or English. Works great for bilingual commands."
        },
        {
            question: "Can I use it offline?",
            answer: "Partially. You can view previously loaded maps. Voice input and new location searches require an internet connection."
        }
    ];

    return (
        <div className="container mx-auto px-4 py-16 md:px-6">
            <div className="mx-auto max-w-3xl">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 text-center">
                    Frequently Asked Questions
                </h1>
                <p className="mb-12 text-lg text-slate-600 text-center">
                    Everything you need to know about Hey Horizon.
                </p>

                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <div key={index} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900">{faq.question}</h3>
                            <p className="mt-2 text-slate-600">{faq.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
