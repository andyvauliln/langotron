
import React from 'react';

const CopyOutline: React.FC = () => {
  const alternatives = [
    {
      angle: "Proactive Calls",
      h1: "Stop forgetting to study. The AI tutor that calls you.",
      h2: "Langotron finds you on WhatsApp for 30-minute lessons exactly when you're free. No apps to open, no motivation required."
    },
    {
      angle: "Convenience",
      h1: "Language lessons that fit in your pocket (and your schedule).",
      h2: "Real 30-minute speaking sessions delivered via WhatsApp calls. Practice on your commute, at lunch, or after work."
    },
    {
      angle: "Premium Quality",
      h1: "Premium AI tutoring that remembers your mistakes.",
      h2: "Upgrade from casual apps to a proactive tutor with persistent memory of your goals and progress. High-quality learning, no human pricing."
    },
    {
      angle: "Price vs Human Tutors",
      h1: "The $3 language lesson that actually makes you fluent.",
      h2: "Why pay $30 for a human tutor when you can get the same proactive, personalized experience for a fraction of the cost?"
    },
    {
      angle: "Multi-Language Flexibility",
      h1: "Learn 10+ languages with one proactive tutor.",
      h2: "Switch between English, Spanish, Japanese and more in a single bundle. Langotron calls you on WhatsApp for 30 minutes of live practice."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen p-8 max-w-4xl mx-auto space-y-12 pb-24">
      <header className="border-b pb-6">
        <h1 className="text-3xl font-black text-slate-900">Langotron Copy Strategy</h1>
        <p className="text-slate-500">Internal planning and alternative angles</p>
      </header>

      <section className="space-y-6">
        <h2 className="text-xl font-bold text-indigo-600 uppercase tracking-widest">Section 1: Content Outline</h2>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <h3 className="font-bold">Hero</h3>
            <p className="text-sm text-slate-600">The core hook: The tutor calls YOU. Highlighting consistency and the WhatsApp platform.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <h3 className="font-bold">Problem</h3>
            <p className="text-sm text-slate-600">App fatigue and 'game-ified' learning that doesn't lead to speaking confidence.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <h3 className="font-bold">Solution</h3>
            <p className="text-sm text-slate-600">3-step process: Schedule -> WhatsApp Call -> Summary/Homework.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <h3 className="font-bold">Personalization</h3>
            <p className="text-sm text-slate-600">Emphasis on 'Persistent Memory' and being able to command the tutor style.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <h3 className="font-bold">Pricing</h3>
            <p className="text-sm text-slate-600">Comparison of $3/lesson vs $15+ for humans. Clear 3-day trial path.</p>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-xl font-bold text-indigo-600 uppercase tracking-widest">Section 2: Hero Alternatives</h2>
        <div className="space-y-6">
          {alternatives.map((alt, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-indigo-500">
              <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest mb-2 block">Angle: {alt.angle}</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{alt.h1}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{alt.h2}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-indigo-900 text-white p-8 rounded-3xl">
        <h2 className="font-bold mb-4">Implementation Assumptions</h2>
        <ul className="list-disc list-inside text-indigo-100 text-sm space-y-2">
          <li>Assumed WhatsApp is the primary and only messaging channel for initial launch.</li>
          <li>Assumed the "Proactive Call" is the core USP (Unique Selling Proposition).</li>
          <li>Lesson bundles are set at a flat $3/lesson to emphasize simplicity.</li>
          <li>AI capabilities include real-time voice and video processing (Gemini 2.5 Flash Native Audio).</li>
        </ul>
      </section>
    </div>
  );
};

export default CopyOutline;
