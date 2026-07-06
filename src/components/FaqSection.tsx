import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Search, HelpCircle, Phone, ArrowUpRight } from 'lucide-react';
import { FAQS } from '../data';

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'General' | 'Booking & Reports' | 'Home Collection' | 'Preparations'>('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  const categories = ['All', 'General', 'Booking & Reports', 'Home Collection', 'Preparations'] as const;

  const filteredFaqs = activeCategory === 'All'
    ? FAQS
    : FAQS.filter(faq => faq.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  return (
    <div id="faq-section" className="max-w-4xl mx-auto px-4 pb-12">
      {/* FAQ Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
        <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Patient Assistance</span>
        <h1 className="text-3xl font-sans font-extrabold tracking-tight text-gray-950">
          Frequently Answered Diagnostic Questions
        </h1>
        <p className="text-sm text-gray-600 font-medium">
          Find precise guidance on fasting protocols, report dispatch timelines, home phlebotomy setups, and international NABL ISO criteria.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-1.5 justify-center mb-8 pb-3 border-b border-gray-100">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setActiveCategory(cat); setExpandedFaqId(null); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeCategory === cat
                ? 'bg-[#0F6CBD] text-white shadow-md'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
            }`}
            id={`faq-category-${cat.toLowerCase().replace(/\s/g, '-')}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isExpanded = expandedFaqId === faq.id;
          return (
            <div 
              key={faq.id}
              className={`bg-white border rounded-2xl overflow-hidden transition-all duration-200 ${
                isExpanded ? 'border-blue-200 shadow-sm' : 'border-gray-150 hover:border-gray-350'
              }`}
              id={`faq-accordion-item-${faq.id}`}
            >
              <button
                onClick={() => toggleExpand(faq.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm text-gray-900 focus:outline-none"
                aria-expanded={isExpanded}
                id={`faq-trigger-${faq.id}`}
              >
                <span className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#0F6CBD] shrink-0" />
                  <span>{faq.question}</span>
                </span>
                <span className="w-6 h-6 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100 shrink-0">
                  {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-5 pb-5 pt-1 text-xs text-gray-600 leading-relaxed font-semibold border-t border-gray-50">
                      {faq.answer}
                      <span className="block mt-3 text-[10px] text-[#0F6CBD] font-extrabold uppercase tracking-wide">
                        Category: {faq.category} • Certified Support FAQ
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Custom conversion helpline box */}
      <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#0F6CBD]/10 to-teal-500/5 border border-[#0F6CBD]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-gray-900">Have a customized diagnostic inquiry?</h4>
          <p className="text-xs text-gray-500 font-medium">Our medical counsellors are online to guide you regarding your tests or prescriptions.</p>
        </div>
        <a
          href="tel:+911140998800"
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold shadow flex items-center gap-1.5 transition-all"
        >
          <span>Speak to an Advisor</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

    </div>
  );
}
