
import  { useState } from 'react';
import { APP_INFO_SECTIONS } from '../data';
import { ArrowLeft, BookOpen, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

interface InfoSubscreenProps {
  onBack: () => void;
}

export default function InfoSubscreen({ onBack }: InfoSubscreenProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="space-y-6 animate-fadeIn" id="info-subscreen-container">
      {/* Header */}
      <div className="flex items-center space-x-3 pb-3 border-b border-gray-100" id="info-header">
        <button
          onClick={onBack}
          className="p-1 px-1.5 text-gray-500 hover:text-maroon transition-colors hover:bg-maroon-soft rounded-full cursor-pointer"
          id="info-back-arrow"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-sans font-bold text-gray-800" id="info-title">
          Partner Program Info
        </h2>
      </div>

      <div className="flex items-center space-x-2.5 bg-maroon-soft text-maroon p-4 rounded-2xl border border-maroon/5 text-xs font-semibold" id="info-hero-badge">
        <ShieldCheck className="w-6 h-6 shrink-0 text-maroon" />
        <span>You are currently classified as a Licensed Clinical Vendor Partner. Access governed under standard provincial pharmacy codes.</span>
      </div>

      {/* Accordion Blocks */}
      <div className="space-y-3" id="info-accordion-series">
        {APP_INFO_SECTIONS.map((section, idx) => {
          const isExpanded = expandedIndex === idx;
          return (
            <div
              key={idx}
              className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-2xs transition-all"
              id={`accord-block-${idx}`}
            >
              <button
                onClick={() => toggleExpand(idx)}
                className="w-full p-4 text-left font-sans font-bold text-xs uppercase tracking-wider text-gray-750 text-gray-800 flex items-center justify-between cursor-pointer hover:bg-maroon-soft/30"
                id={`accord-btn-${idx}`}
              >
                <div className="flex items-center space-x-2.5">
                  <BookOpen className="w-4 h-4 text-maroon" />
                  <span>{section.title}</span>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-maroon" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                )}
              </button>

              {isExpanded && (
                <div className="p-4 pt-1.5 bg-gray-50 border-t border-gray-100/50 text-xs text-gray-600 leading-relaxed font-sans" id={`accord-body-${idx}`}>
                  {section.content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-5 bg-maroon text-white rounded-2xl relative overflow-hidden" id="support-accent-card">
        <div className="absolute right-0 bottom-0 w-28 h-28 bg-white/5 rounded-full translate-x-8 translate-y-8" />
        <h3 className="text-sm font-display font-bold mb-1">Regional Liaison Officer</h3>
        <p className="text-[11px] text-red-100 opacity-90 leading-relaxed">
          Need custom dispatch rates or contract reviews? Reach out to your local clinical liaison via provincial slack portal or direct escalation line.
        </p>
      </div>
    </div>
  );
}
