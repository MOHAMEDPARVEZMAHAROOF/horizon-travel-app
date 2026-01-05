import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, MapPin } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="border-t border-slate-200 bg-white py-12 text-slate-600">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2">
                            <MapPin className="h-6 w-6 text-primary-600" />
                            <span className="text-xl font-bold text-slate-900">Hey Horizon</span>
                        </Link>
                        <p className="text-sm">
                            Your AI Voice Companion for Every Moment. Speak naturally, see locations instantly.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 font-semibold text-slate-900">Product</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/demo" className="hover:text-primary-600">Demo</Link></li>
                            <li><Link to="/how-it-works" className="hover:text-primary-600">How It Works</Link></li>
                            <li><Link to="/download" className="hover:text-primary-600">Download</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 font-semibold text-slate-900">Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/faq" className="hover:text-primary-600">FAQ</Link></li>
                            <li><Link to="/contact" className="hover:text-primary-600">Contact</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary-600">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 font-semibold text-slate-900">Connect</h3>
                        <div className="flex gap-4">
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">
                                <Github className="h-5 w-5" />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-100 pt-8 text-center text-sm">
                    © {new Date().getFullYear()} Hey Horizon. All rights reserved.
                </div>
            </div>
        </footer>
    );
};
