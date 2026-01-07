
import React from 'react';

const SolutionSection: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">The tutor that comes to you</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Langotron is the first proactive AI tutor. Instead of waiting for you to find time, it calls you exactly when you said you’re free.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0"></div>

          {[
            {
              step: "01",
              title: "Set your schedule",
              desc: "Pick your language, goals, and the exact times you want to learn."
            },
            {
              step: "02",
              title: "Answer the call",
              desc: "Langotron calls your WhatsApp for a 30-minute interactive session."
            },
            {
              step: "03",
              title: "Review & Grow",
              desc: "Get an instant summary, homework, and quiz links after every call."
            }
          ].map((item, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-900 flex items-center justify-center font-black text-2xl mb-6 shadow-lg shadow-emerald-500/20">
                {item.step}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-slate-800 rounded-3xl p-8 md:p-12 border border-slate-700">
           <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
               <h3 className="text-2xl font-bold mb-6">What happens after the call?</h3>
               <ul className="space-y-4">
                 {[
                   "Instant session summaries highlighting your progress.",
                   "Personalized homework based on your specific mistakes.",
                   "Links to interactive quizzes to test your vocabulary.",
                   "A proactive nudge if you miss a scheduled session."
                 ].map((text, i) => (
                   <li key={i} className="flex items-start gap-3">
                     <i className="fa-solid fa-circle-check text-emerald-500 mt-1"></i>
                     <span className="text-slate-300">{text}</span>
                   </li>
                 ))}
               </ul>
             </div>
             <div className="bg-slate-900 rounded-2xl p-4 border border-slate-700 font-mono text-sm">
                <p className="text-emerald-500 mb-2 font-bold">Langotron Tutor:</p>
                <p className="text-slate-300 mb-4">"Great lesson, Sarah! Here's your summary for today's session on 'Business Negotiations'."</p>
                <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-emerald-500 mb-4">
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Homework</p>
                    <p className="text-slate-200">Practice the 'Conditional II' tense using these 5 work scenarios...</p>
                </div>
                <div className="bg-indigo-600 p-2 rounded-lg text-center font-bold text-white cursor-pointer hover:bg-indigo-500 transition-colors">
                    Start Quiz (5 mins)
                </div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
