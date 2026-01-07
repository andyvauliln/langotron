
import React from 'react';

interface HeroProps {
  onTrialClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onTrialClick }) => {
  return (
    <section className="relative bg-slate-900 text-white pt-20 pb-24 px-6 overflow-hidden">
      {/* Gradient Background Decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest py-1 px-3 rounded-full mb-6">
          Premium AI Education
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
          Finally speak with confidence. <br/>
          <span className="text-emerald-400">The AI tutor that calls you.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Langotron calls you proactively on WhatsApp for 30-minute lessons in any language. 
          No apps to open, no schedules to forget. Just pick up and practice.
        </p>

        <div className="space-y-4 md:space-y-0 md:flex md:justify-center md:gap-8 mb-12 text-left md:text-center text-slate-200">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-check text-emerald-500"></i>
            <span>No scheduling drama</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-check text-emerald-500"></i>
            <span>Persistent memory of your progress</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-check text-emerald-500"></i>
            <span>Audio or Video calls</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <button 
            onClick={onTrialClick}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 text-lg font-bold py-4 px-10 rounded-full transition-all shadow-xl hover:shadow-emerald-500/20 active:scale-95"
          >
            Start 3-Day Trial
          </button>
          <p className="text-sm text-slate-400">
            No new app required. Just WhatsApp.
          </p>
        </div>

        <div className="mt-16 flex flex-col items-center">
          <div className="flex -space-x-3 mb-4">
             {[1,2,3,4].map(i => (
               <img key={i} className="w-10 h-10 rounded-full border-2 border-slate-900" src={`https://picsum.photos/seed/${i+10}/100/100`} alt="User avatar" />
             ))}
          </div>
          <p className="text-slate-400 font-medium">
            Join early learners testing AI calls in 10+ languages
          </p>
        </div>
      </div>

      {/* Visual Representation of incoming call */}
      <div className="mt-20 max-w-xs mx-auto md:max-w-md bg-white rounded-3xl p-4 shadow-2xl relative">
        <div className="bg-slate-50 rounded-2xl p-6 flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <i className="fa-brands fa-whatsapp text-emerald-600 text-3xl"></i>
            </div>
            <div className="text-center">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">WhatsApp Call</p>
                <p className="text-xl font-bold text-slate-800">Langotron Tutor</p>
                <p className="text-sm text-emerald-600 font-medium animate-pulse">Incoming Audio Call...</p>
            </div>
            <div className="flex gap-12 mt-10">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-red-600 transition-colors">
                        <i className="fa-solid fa-phone-slash"></i>
                    </div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Decline</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-emerald-600 transition-colors animate-bounce">
                        <i className="fa-solid fa-phone"></i>
                    </div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Answer</span>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
