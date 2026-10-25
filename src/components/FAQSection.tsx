import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_DATA } from '../data/faq';

export const FAQSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-2']);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-24 bg-[#0E0E0E] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Clarity & Studio Policies</span>
          </div>
          <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-[#8E8A84] text-sm sm:text-base leading-relaxed">
            Everything you need to know about booking, walk-in availability, pricing structures, and
            sanitary protocols at our South Indianapolis studio.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-3">
          {FAQ_DATA.map((item) => {
            const isOpen = openIds.includes(item.id);

            return (
              <div
                key={item.id}
                className={`rounded-lg bg-[#141414] border transition-colors ${
                  isOpen ? 'border-[#A82424]/60' : 'border-[#F1EDE5]/10 hover:border-[#F1EDE5]/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Syne'] font-bold text-base sm:text-lg text-[#F1EDE5]">
                    {item.question}
                  </span>
                  <div className="w-7 h-7 rounded bg-[#1C1C1C] flex items-center justify-center text-[#8E8A84] shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#A82424]" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm font-sans text-[#B3AFA8] leading-relaxed border-t border-[#F1EDE5]/5 pt-4 animate-fade-in">
                    <p>{item.answer}</p>
                    <span className="inline-block mt-3 text-[10px] font-mono px-2 py-0.5 rounded bg-[#1A1A1A] text-[#8E8A84]">
                      Category: {item.category}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
