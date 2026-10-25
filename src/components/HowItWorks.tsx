import React, { useState } from 'react';
import { Upload, Users, MessageSquare, Flame } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'SHARE YOUR IDEA',
      subtitle: 'Inspiration & Vision',
      desc: 'Use our online consultation intake or AI Idea Assist to describe your tattoo concept. Upload 1 to 4 reference images, indicate approximate size, and select your preferred placement.',
      icon: Upload,
      deliverable: 'Structured Project Brief & Intake Record',
    },
    {
      num: '02',
      title: 'MATCH WITH AN ARTIST',
      subtitle: 'Style Alignment',
      desc: 'Choose your desired artist directly or let our studio coordinator recommend the resident specialist whose signature hand best aligns with your aesthetic and technique.',
      icon: Users,
      deliverable: 'Artist Review & Timeline Confirmation',
    },
    {
      num: '03',
      title: 'PRIVATE CONSULTATION',
      subtitle: 'Anatomy & Strategy',
      desc: 'Meet via text, call, or private studio walkthrough. Review anatomical flow, finalize size dimensions, discuss preparation, and secure your session date with a deposit.',
      icon: MessageSquare,
      deliverable: 'Custom Anatomical Stencil & Sizing Mockup',
    },
    {
      num: '04',
      title: 'GET INKED & HEAL',
      subtitle: 'The Studio Session',
      desc: 'Arrive at our South Indy studio, relax in our private leather suites, review the final hand-drawn stencil on your skin, and commence your session with premium aftercare support.',
      icon: Flame,
      deliverable: 'Medical-Grade Wrap & 3-Stage Aftercare Kit',
    },
  ];

  return (
    <section className="py-24 bg-[#0B0B0B] border-b border-[#F1EDE5]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A82424]" />
            <span>Process & Transparency</span>
          </div>
          <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
            How It Works
          </h2>
          <p className="mt-4 text-[#8E8A84] text-sm sm:text-base leading-relaxed">
            We de-mystify the custom tattoo experience. No confusing jargon, no pretension — just a
            refined 4-step path from your raw concept to permanent art.
          </p>
        </div>

        {/* Steps Grid with Connecting Line */}
        <div className="relative">
          {/* Animated Connecting Line on Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] bg-[#1F1F1F] -translate-y-12 z-0">
            <div
              className="h-full bg-gradient-to-r from-[#A82424] to-[#C42B2B] transition-all duration-500"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              const isActive = activeStep === idx;

              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`p-6 rounded-lg bg-[#141414] border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'border-[#A82424] shadow-xl shadow-[#A82424]/10 bg-[#181818]'
                      : 'border-[#F1EDE5]/10 hover:border-[#F1EDE5]/25 hover:bg-[#161616]'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Top Row: Number & Icon */}
                    <div className="flex items-center justify-between">
                      <span className="font-['Syne'] font-extrabold text-3xl text-[#F1EDE5]">
                        {step.num}
                      </span>
                      <div
                        className={`w-10 h-10 rounded flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-[#A82424] text-[#F1EDE5]'
                            : 'bg-[#1C1C1C] text-[#8E8A84]'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                        {step.subtitle}
                      </span>
                      <h3 className="font-['Syne'] font-bold text-lg text-[#F1EDE5] tracking-tight mt-0.5">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-xs text-[#B3AFA8] leading-relaxed font-sans">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F1EDE5]/10">
                    <span className="text-[10px] font-mono text-[#8E8A84] block">Key Milestone:</span>
                    <span className="text-[11px] font-mono text-[#D6D1C7] font-medium">
                      {step.deliverable}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
