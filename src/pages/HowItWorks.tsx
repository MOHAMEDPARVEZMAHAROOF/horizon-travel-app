import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/UI/Button';

export const HowItWorks = () => {
    return (
        <div className="container mx-auto px-4 py-16 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    How Hey Horizon Works
                </h1>
                <p className="mb-12 text-xl text-slate-600">
                    Speak. See. Navigate. Auto-magic location detection.
                </p>
            </div>

            <div className="mx-auto max-w-4xl space-y-16">
                {/* Step 1 */}
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600 font-bold text-xl">
                            1
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">User Speaks Command</h2>
                        <p className="text-slate-600 text-lg">
                            You simply say: <span className="italic text-slate-800">"Visit Taj Mahal in Agra and then go to Delhi"</span>.
                            Natural language is fully supported.
                        </p>
                    </div>
                    <div className="flex-1 bg-slate-100 p-8 rounded-2xl border border-slate-200">
                        <div className="font-mono text-sm text-slate-700">
                            User Input: "Visit Taj Mahal in Agra..."
                        </div>
                    </div>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
                    <div className="flex-1 space-y-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600 font-bold text-xl">
                            2
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">AI Processing & Extraction</h2>
                        <p className="text-slate-600 text-lg">
                            Our AI extracts locations, intent, and context. It understands that you want to visit two specific places in a specific order.
                        </p>
                    </div>
                    <div className="flex-1 bg-slate-100 p-8 rounded-2xl border border-slate-200">
                        <div className="font-mono text-sm text-slate-700 space-y-2">
                            <p>Intent: NAVIGATE</p>
                            <p>Locations: ["Taj Mahal", "Agra", "Delhi"]</p>
                        </div>
                    </div>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600 font-bold text-xl">
                            3
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Instant Visualization</h2>
                        <p className="text-slate-600 text-lg">
                            The map updates instantly. Markers are dropped, routes are drawn, and the view zooms to fit everything perfectly.
                        </p>
                    </div>
                    <div className="flex-1 bg-slate-100 p-8 rounded-2xl border border-slate-200 flex items-center justify-center">
                        <div className="text-center">
                            <span className="text-4xl">🗺️</span>
                            <p className="mt-2 font-medium">Map Updates Automatically</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-20 text-center">
                <h2 className="text-2xl font-bold mb-6">Ready to try it?</h2>
                <Link to="/demo">
                    <Button size="lg" className="rounded-full px-10">Try Demo Now</Button>
                </Link>
            </div>

            <div className="mt-24 border-t border-slate-200 pt-16">
                <h2 className="text-3xl font-bold text-center mb-12">Technology Stack</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { name: "React 18+", desc: "Frontend Core" },
                        { name: "Leaflet.js", desc: "Interactive Maps" },
                        { name: "Web Speech API", desc: "Native Voice Support" },
                        { name: "Groq AI", desc: "Fast Inference" },
                        { name: "Nominatim", desc: "Open Geocoding" },
                        { name: "Tailwind CSS", desc: "Modern Styling" },
                        { name: "Zustand", desc: "State Management" },
                        { name: "Vite", desc: "Next Gen Tooling" }
                    ].map((tech) => (
                        <div key={tech.name} className="p-4 bg-white shadow-sm rounded-xl border border-slate-100">
                            <h3 className="font-bold text-slate-900">{tech.name}</h3>
                            <p className="text-sm text-slate-500">{tech.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
