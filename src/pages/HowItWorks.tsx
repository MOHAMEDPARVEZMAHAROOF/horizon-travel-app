import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Globe, Lock, Zap } from 'lucide-react';

export const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            How Hey Horizon Works
          </h1>
          <p className="text-2xl text-gray-600">
            From voice to action in seconds
          </p>
        </div>

        {/* Process Flow */}
        <div className="bg-white rounded-lg shadow-xl p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            5-Step Process
          </h2>
          
          <div className="grid md:grid-cols-5 gap-4 mb-8">
            {[
              { icon: '🎤', title: 'Voice Input', desc: 'Speak naturally' },
              { icon: '📝', title: 'Transcription', desc: 'Audio to text' },
              { icon: '🧠', title: 'AI Processing', desc: 'Groq LLM' },
              { icon: '⚙️', title: 'Execution', desc: 'Take action' },
              { icon: '📢', title: 'Response', desc: 'Get feedback' }
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl mb-2">{step.icon}</div>
                <h3 className="font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
                {i < 4 && <ArrowRight className="mt-4 mx-auto text-blue-500" />}
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            { title: 'Frontend', items: ['React 18+', 'TypeScript', 'Tailwind CSS'] },
            { title: 'Backend', items: ['Groq API', 'N8N Workflows', 'OpenStreetMap'] },
            { title: 'Deployment', items: ['Vercel', 'GitHub', 'Codespaces'] }
          ].map((section, i) => (
            <div key={i} className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.items.map((item, j) => (
                  <li key={j} className="text-gray-700 flex items-center">
                    <span className="text-blue-500 mr-2">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link 
            to="/demo" 
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold text-lg"
          >
            Try It Now
            <ArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
};