import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, Map as MapIcon, Brain } from 'lucide-react';
import { Button } from '../components/UI/Button';
import { Card } from '../components/UI/Card';

export const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white py-20 sm:py-32">
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl">
                        Your AI Voice Companion <br className="hidden sm:inline" />
                        <span className="text-primary-600">for Every Moment</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl">
                        Speak naturally. See locations instantly on the map.
                        Experience the future of voice-controlled navigation and mapping.
                    </p>
                    <div className="mt-10 flex justify-center gap-4">
                        <Link to="/demo">
                            <Button size="lg" className="rounded-full px-8 text-lg">
                                Launch Voice Demo
                            </Button>
                        </Link>
                        <Link to="/how-it-works">
                            <Button variant="outline" size="lg" className="rounded-full px-8 text-lg">
                                Learn More
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Background Decorative Elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none opacity-30">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
                    <div className="absolute top-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-slate-50 py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid gap-8 md:grid-cols-3">
                        <Card className="p-6 transition-transform hover:-translate-y-1">
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                                <Mic className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-slate-900">Voice Recognition</h3>
                            <p className="mb-4 text-slate-600">
                                Speak in natural language. Any place you mention appears on your map instantly.
                            </p>
                            <Link to="/how-it-works" className="text-primary-600 hover:text-primary-700 font-medium">
                                Explore &rarr;
                            </Link>
                        </Card>

                        <Card className="p-6 transition-transform hover:-translate-y-1">
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                                <MapIcon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-slate-900">Auto-Map Visualization</h3>
                            <p className="mb-4 text-slate-600">
                                Mention any location, and we'll mark it on the map automatically. No extra clicks needed.
                            </p>
                            <Link to="/demo" className="text-indigo-600 hover:text-indigo-700 font-medium">
                                See in Action &rarr;
                            </Link>
                        </Card>

                        <Card className="p-6 transition-transform hover:-translate-y-1">
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                                <Brain className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-slate-900">AI Powered</h3>
                            <p className="mb-4 text-slate-600">
                                Powered by Groq. Understands context, intent, and visualizes every location you mention.
                            </p>
                            <Link to="/how-it-works" className="text-emerald-600 hover:text-emerald-700 font-medium">
                                Learn More &rarr;
                            </Link>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
};
