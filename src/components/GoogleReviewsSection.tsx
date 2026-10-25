import React, { useState } from 'react';
import { Star, MessageSquareQuote, ExternalLink, CheckCircle } from 'lucide-react';
import { REVIEWS_DATA, REVIEWS_SUMMARY } from '../data/reviews';

export const GoogleReviewsSection: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('ALL');

  const tags = ['ALL', 'CUSTOM TATTOO', 'PIERCING', 'FIRST TATTOO', 'WALK-IN', 'RETURNING CUSTOMER'];

  const filteredReviews = REVIEWS_DATA.filter(
    (r) => selectedTag === 'ALL' || r.tag === selectedTag
  );

  return (
    <section id="reviews" className="py-24 bg-[#0E0E0E] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A82424]" />
              <span>Collector Testimonials</span>
            </div>
            <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
              Words From The Chair
            </h2>
            <p className="mt-2 text-[#8E8A84] text-sm max-w-2xl font-sans">
              Authentic customer feedback sourced directly from Google Business Profile directory records.
            </p>
          </div>

          {/* Rating Summary Box */}
          <div className="p-4 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 flex items-center gap-4 shrink-0">
            <div className="text-right">
              <div className="flex items-center gap-1 text-amber-400 justify-end">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-mono text-[#8E8A84] block mt-1">
                {REVIEWS_SUMMARY.totalReviews}+ Verified Google Reviews
              </span>
            </div>
            <div className="border-l border-[#F1EDE5]/10 pl-4">
              <span className="font-['Syne'] font-extrabold text-3xl text-[#F1EDE5]">
                {REVIEWS_SUMMARY.averageRating}
              </span>
              <span className="text-xs font-mono text-[#8E8A84] block">/ 5.0</span>
            </div>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded text-[11px] font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedTag === tag
                  ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold'
                  : 'bg-[#141414] text-[#8E8A84] hover:text-[#F1EDE5] border border-[#F1EDE5]/10'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-8 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 flex flex-col justify-between hover:border-[#A82424]/40 transition-colors shadow-lg"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[#1C1C1C] border border-[#F1EDE5]/10 text-[#D6D1C7]">
                    {rev.tag}
                  </span>
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <MessageSquareQuote className="w-8 h-8 text-[#A82424]/20 absolute -top-2 -left-2 -z-0" />
                  <p className="font-['Cormorant_Garamond'] text-lg italic text-[#F1EDE5] leading-relaxed relative z-10">
                    "{rev.quote}"
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-[#F1EDE5]/10 mt-6 flex items-center justify-between text-xs font-mono">
                <div>
                  <div className="flex items-center gap-1.5 text-[#F1EDE5] font-semibold">
                    <span>{rev.author}</span>
                    <CheckCircle className="w-3 h-3 text-green-500" />
                  </div>
                  {rev.artistMentioned && (
                    <span className="text-[10px] text-[#A82424] block">
                      Artist: {rev.artistMentioned}
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-[#8E8A84]">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Callout */}
        <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://google.com/maps/search/?api=1&query=INKSTINCT+TATTOO+Indianapolis+8305+US+31+S"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#1A1A1A] hover:bg-[#242424] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono uppercase tracking-wider transition-colors"
          >
            <span>Read More Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#A82424]" />
          </a>
        </div>
      </div>
    </section>
  );
};
