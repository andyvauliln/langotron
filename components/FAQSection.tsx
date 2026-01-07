
import React from 'react';

const FAQSection: React.FC = () => {
  const faqs = [
    {
      q: "Is this a real person or AI?",
      a: "Langotron is powered by advanced Artificial Intelligence designed specifically for language education. It mimics the behavior of a high-quality human tutor with persistent memory and a proactive personality."
    },
    {
      q: "Which languages are supported?",
      a: "We support all major world languages (English, Spanish, French, German, Japanese, Chinese, etc.). You can even test more niche languages during your free trial!"
    },
    {
      q: "Do I need to install a new app?",
      a: "No! Langotron works entirely through WhatsApp. You’ll receive calls and messages just like you would from a friend or colleague."
    },
    {
      q: "What if I miss a call?",
      a: "If you're unavailable, Langotron will send you a follow-up message on WhatsApp with a link to easily reschedule that lesson for a better time."
    },
    {
      q: "Is my data and conversation history private?",
      a: "Absolutely. We use industry-standard encryption, and your conversation data is used only to improve your personal AI's memory of your learning goals."
    },
    {
      q: "Can I change my schedule later?",
      a: "Yes, you can update your preferred days and times directly through the WhatsApp chat interface at any time."
    },
    {
      q: "Can I switch languages with the same bundle?",
      a: "Yes! Your lesson credits are flexible. You can use 5 lessons for Italian and the remaining 5 for Korean if you wish."
    }
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-slate-100 pb-6">
              <h3 className="text-lg font-bold text-slate-800 mb-3">{faq.q}</h3>
              <p className="text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
