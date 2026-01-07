
import React from 'react';

interface FooterProps {
  onTrialClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onTrialClick }) => {
  return (
    <footer className="bg-slate-900 text-white py-20 px-6 border-t border-slate-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Stop studying. Start speaking.</h2>
        <p className="text-slate-400 text-lg mb-10">
          The only way to reach fluency is consistency. Let a tutor that calls you keep you on track.
        </p>
        
        <div className="flex flex-col md:flex-row justify-center gap-4 mb-16">
          <button 
            onClick={onTrialClick}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-4 px-10 rounded-full transition-all text-lg"
          >
            Start 3-Day Trial
          </button>
          <button 
            onClick={onTrialClick}
            className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-10 rounded-full border border-slate-700 transition-all text-lg"
          >
            Let Langotron Call Me
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-slate-800 pt-10">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-emerald-500">LANGOTRON</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Langotron AI. Premium lessons, in your pocket.
          </p>
          <div className="flex gap-6">
             <i className="fa-brands fa-whatsapp text-xl text-slate-600 hover:text-emerald-500 cursor-pointer transition-colors"></i>
             <i className="fa-brands fa-instagram text-xl text-slate-600 hover:text-pink-500 cursor-pointer transition-colors"></i>
             <i className="fa-brands fa-twitter text-xl text-slate-600 hover:text-blue-400 cursor-pointer transition-colors"></i>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
