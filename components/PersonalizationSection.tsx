
import React from 'react';

const PersonalizationSection: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
             <div className="relative">
                <div className="absolute -inset-4 bg-emerald-500/10 rounded-3xl blur-xl"></div>
                <div className="relative bg-white border border-slate-200 rounded-2xl p-6 shadow-xl space-y-4">
                   <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <i className="fa-solid fa-brain text-indigo-600"></i>
                      </div>
                      <span className="font-bold text-slate-800">Tutor Intelligence</span>
                   </div>
                   <div className="space-y-3">
                      <div className="bg-slate-50 p-3 rounded-lg flex justify-between items-center">
                         <span className="text-sm font-medium text-slate-600">Vocab Bank</span>
                         <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold">452 Words</span>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-lg flex justify-between items-center">
                         <span className="text-sm font-medium text-slate-600">Focus Area</span>
                         <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Business English</span>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-lg">
                         <span className="text-xs font-bold text-slate-400 uppercase">Customization Command:</span>
                         <p className="text-sm italic text-slate-700 mt-1">"Be stricter with my pronunciation and explain grammar in Indonesian."</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">The "Same Teacher" Feeling</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Langotron isn't a random chatbot. It builds a persistent memory of your goals, weak points, and vocabulary bank. It remembers the mistakes you made last Tuesday and brings them back for review.
            </p>
            <div className="space-y-6">
               {[
                 { title: "Adaptable Style", desc: "Tell it to be 'stricter', 'speak slower', or 'explain in your native language'." },
                 { title: "Goal Focused", desc: "Preparing for the IELTS? Working on a promotion? Your tutor pivots every lesson to match." },
                 { title: "Continuous Context", desc: "Pick up exactly where you left off, every single time." }
               ].map((feat, i) => (
                 <div key={i} className="flex gap-4">
                   <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                      <i className="fa-solid fa-bolt text-xs"></i>
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-800">{feat.title}</h4>
                     <p className="text-slate-600 text-sm">{feat.desc}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizationSection;
