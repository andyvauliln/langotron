
import React from 'react';

const PricingSection: React.FC = () => {
  const bundles = [
    {
      name: "Starter",
      lessons: 10,
      total: 30,
      bestFor: "Casual learners",
      rate: "$3 / lesson",
      cta: "Choose Starter",
      popular: false
    },
    {
      name: "Consistent",
      lessons: 20,
      total: 60,
      bestFor: "Regular practice",
      rate: "$3 / lesson",
      cta: "Choose Consistent",
      popular: true
    },
    {
      name: "Intensive",
      lessons: 30,
      total: 90,
      bestFor: "Rapid progress",
      rate: "$3 / lesson",
      cta: "Choose Intensive",
      popular: false
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-900 text-white" id="pricing">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="bg-emerald-500/20 text-emerald-400 font-bold px-4 py-2 rounded-2xl inline-block mb-4">
             Risk-Free: 3-Day Free Trial (3 Lessons)
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Premium AI, Transparent Pricing</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Traditional human tutors cost $15-$30 per hour. Langotron gives you the same premium quality for a fraction of the price.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {bundles.map((bundle, i) => (
            <div 
              key={i} 
              className={`relative bg-slate-800 rounded-3xl p-8 border ${bundle.popular ? 'border-emerald-500 shadow-2xl shadow-emerald-500/10' : 'border-slate-700'}`}
            >
              {bundle.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-slate-900 text-xs font-black uppercase tracking-widest px-4 py-1 rounded-full">
                  Best Value
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{bundle.name}</h3>
              <p className="text-slate-400 text-sm mb-6">{bundle.bestFor}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-black">${bundle.total}</span>
                <span className="text-slate-400 text-sm ml-2">total</span>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm border-b border-slate-700 pb-2">
                  <span className="text-slate-400">Lessons (30-min)</span>
                  <span className="font-bold text-white">{bundle.lessons}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-slate-700 pb-2">
                  <span className="text-slate-400">Rate / lesson</span>
                  <span className="font-bold text-white">{bundle.rate}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Valid for</span>
                  <span className="font-bold text-white">All Languages</span>
                </div>
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${bundle.popular ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-slate-700 text-white hover:bg-slate-600'}`}>
                {bundle.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
            <p className="text-slate-500 text-sm">
              <i className="fa-solid fa-earth-americas mr-2"></i>
              Mix languages inside the same bundle (e.g. English + Japanese) at no extra cost.
            </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
