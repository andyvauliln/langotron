
import React from 'react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 text-center">
          Why "just an app" isn't enough
        </h2>
        
        <p className="text-lg text-slate-600 mb-12 text-center max-w-2xl mx-auto">
          We’ve all been there: downloading an app, doing it for three days, then ignoring the notifications until you eventually delete it. Without a real commitment, you never actually start <span className="text-indigo-600 font-semibold italic">speaking</span>.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: "fa-gamepad",
              title: "Apps feel like games, not real conversation.",
              desc: "Matching cards and multiple choice doesn't prepare you for a real-world chat with a native speaker."
            },
            {
              icon: "fa-money-bill-wave",
              title: "Human tutors are expensive and rigid.",
              desc: "Paying $30/hour and sticking to a strict weekly slot is hard to maintain for a busy professional."
            },
            {
              icon: "fa-bell-slash",
              title: "Self-study means no accountability.",
              desc: "Notifications are easy to swipe away. A tutor calling you is impossible to ignore."
            },
            {
              icon: "fa-chart-line",
              title: "Progress is slow without speaking.",
              desc: "You can read and listen for years, but fluency only comes from moving your mouth."
            }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <i className={`fa-solid ${item.icon} text-indigo-600 text-xl`}></i>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
