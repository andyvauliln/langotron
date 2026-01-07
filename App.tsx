
import React, { useState } from 'react';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import PersonalizationSection from './components/PersonalizationSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import CopyOutline from './components/CopyOutline';
import TrialModal from './components/TrialModal';

const App: React.FC = () => {
  const [showOutline, setShowOutline] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen">
      {/* Dev Toggle for Outline View */}
      <div className="fixed top-4 right-4 z-50">
        <button 
          onClick={() => setShowOutline(!showOutline)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-lg transition-all"
        >
          {showOutline ? "View Landing Page" : "View Content Outline"}
        </button>
      </div>

      {showOutline ? (
        <CopyOutline />
      ) : (
        <main className="relative">
          <Hero onTrialClick={openModal} />
          <ProblemSection />
          <SolutionSection />
          <PersonalizationSection />
          <TestimonialsSection />
          <PricingSection />
          <FAQSection />
          <Footer onTrialClick={openModal} />
          
          <TrialModal isOpen={isModalOpen} onClose={closeModal} />
        </main>
      )}
    </div>
  );
};

export default App;
