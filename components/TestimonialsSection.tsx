
import React from 'react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: "Marcus R.",
      role: "Project Manager, Germany",
      quote: "I used to spend $25/lesson on human tutors but could only afford once a week. With Langotron, I get 3 lessons a week for less money, and the tutor calls me right after work. My fluency has skyrocketed.",
      tag: "Career Growth"
    },
    {
      name: "Elena S.",
      role: "University Student, Spain",
      quote: "Preparing for my TOEFL was stressful until I set Langotron to 'Stricter Mode'. It corrects every sentence and sends me drills on my mistakes immediately after our WhatsApp call.",
      tag: "Exam Prep"
    },
    {
      name: "Kenji W.",
      role: "Digital Nomad, Japan",
      quote: "I travel a lot, so rigid schedules don't work. Langotron finds me on WhatsApp wherever I am. It's like having a personal teacher in my pocket who actually holds me accountable.",
      tag: "Travel & Lifestyle"
    }
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Learners are finally talking</h2>
          <p className="text-slate-500">Real outcomes from learners who switched to proactive AI calls.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-slate-50 border border-slate-100 p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-wider rounded-full mb-6">
                  {t.tag}
                </span>
                <p className="text-slate-700 italic mb-8 leading-relaxed">"{t.quote}"</p>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-200 pt-6">
                <img className="w-12 h-12 rounded-full" src={`https://picsum.photos/seed/${i+50}/100/100`} alt={t.name} />
                <div>
                  <h4 className="font-bold text-slate-900 leading-none mb-1">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
