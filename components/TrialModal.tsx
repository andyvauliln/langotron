
import React, { useState } from 'react';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TrialModal: React.FC<TrialModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the WhatsApp message
    const targetNumber = '6281338571519';
    const message = encodeURIComponent(`Hi Langotron! I'm ${name}. I'd like to start my 3-day free trial and experience my first AI language lesson.`);
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/${targetNumber}?text=${message}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="bg-slate-900 p-8 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
          <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
            <i className="fa-brands fa-whatsapp text-2xl text-slate-900"></i>
          </div>
          <h2 className="text-2xl font-bold">Start Your Free Trial</h2>
          <p className="text-slate-400 text-sm mt-2">
            No credit card. No apps. Just Langotron calling you on WhatsApp.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              What should your tutor call you?
            </label>
            <input
              autoFocus
              required
              id="name"
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 text-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95 flex items-center justify-center gap-2"
          >
            Claim 3-Day Trial on WhatsApp
            <i className="fa-solid fa-arrow-right text-sm"></i>
          </button>
          
          <p className="text-[10px] text-center text-slate-400 uppercase font-bold tracking-widest">
            Privacy first. We only use WhatsApp for lessons.
          </p>
        </form>
      </div>
    </div>
  );
};

export default TrialModal;
