import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, User, Clock, ArrowRight, X, Heart, MessageSquare, Share2 } from 'lucide-react';
import { ARTICLES } from '../data';
import { BlogArticle } from '../types';

export default function BlogSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Wellness' | 'Prevention' | 'Heart Health' | 'Diagnostics' | 'Nutrition' | 'Lifestyle'>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  // Filter Categories
  const categories = ['All', 'Wellness', 'Prevention', 'Heart Health', 'Diagnostics', 'Nutrition', 'Lifestyle'] as const;

  // Filtered Articles List
  const filteredArticles = useMemo(() => {
    return ARTICLES.filter(article => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            article.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div id="blog-section" className="max-w-7xl mx-auto px-4 pb-12">
      
      {/* Blog Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
        <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Wellness Intelligence</span>
        <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-gray-950">
          Apex Health & Diagnostics Hub
        </h1>
        <p className="text-sm text-gray-600 font-medium">
          Clinical preventative intelligence written by our chief laboratory pathologists, quality managers, and expert consultant cardiologists.
        </p>
      </div>

      {/* Search and Filters Layout */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-8 mb-8 border-b border-gray-100">
        
        {/* Categories Grid (Desktop & Mobile Scroll) */}
        <div className="flex flex-wrap gap-1.5 justify-center md:justify-start w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0F6CBD] text-white shadow-md'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-600'
              }`}
              id={`blog-category-${cat.toLowerCase().replace(/\s/g, '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search health articles, tags..."
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800 bg-white"
            id="blog-search-input"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3 text-xs text-gray-400 hover:text-gray-600"
            >
              Clear
            </button>
          )}
        </div>

      </div>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredArticles.map((article) => (
            <article 
              key={article.id}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              id={`article-card-${article.id}`}
            >
              <div>
                {/* Banner Thumbnail */}
                <div className="relative h-44 overflow-hidden">
                  <img 
                    src={article.imageUrl} 
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-[#0F6CBD] shadow uppercase tracking-wide">
                    {article.category}
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center space-x-3 text-[10px] text-gray-400 font-bold">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>

                  <h3 className="text-sm font-extrabold text-gray-900 leading-snug line-clamp-2 h-10">
                    {article.title}
                  </h3>

                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 font-medium">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 border-t border-gray-50/50 mt-4 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-bold">
                  By {article.author}
                </span>
                <button
                  onClick={() => setActiveArticle(article)}
                  className="text-xs font-bold text-[#0F6CBD] hover:text-blue-800 flex items-center gap-1 hover:underline"
                  id={`read-article-${article.id}-btn`}
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-gray-400 text-sm font-medium">No healthcare articles matching your query was found.</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="text-[#0F6CBD] text-xs font-bold hover:underline mt-2"
          >
            Reset search filter
          </button>
        </div>
      )}

      {/* ARTICLE READER DRAWER / MODAL */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8"
              id="article-modal-container"
            >
              {/* Image Banner */}
              <div className="relative h-64 sm:h-80 w-full">
                <img 
                  src={activeArticle.imageUrl} 
                  alt={activeArticle.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                
                {/* Close Button */}
                <button 
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/45 backdrop-blur-sm hover:bg-black/60 text-white transition-colors"
                  aria-label="Close article"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded-full border border-teal-500/20">
                    {activeArticle.category}
                  </span>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-sans font-extrabold tracking-tight leading-snug">
                    {activeArticle.title}
                  </h2>
                </div>
              </div>

              {/* Reading Content */}
              <div className="p-6 md:p-8 max-h-[50vh] overflow-y-auto space-y-6">
                
                {/* Micro Meta */}
                <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 pb-4 border-b border-gray-100 font-semibold">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-[#0F6CBD]/10 text-[#0F6CBD] flex items-center justify-center font-bold text-xs uppercase">
                      {activeArticle.author.split(' ').pop()?.charAt(0)}
                    </div>
                    <div>
                      <strong className="text-gray-900 font-extrabold block leading-tight">{activeArticle.author}</strong>
                      <span className="text-[10px] text-gray-400 font-medium block">{activeArticle.authorRole}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span>📅 {activeArticle.date}</span>
                    <span>⏱️ {activeArticle.readTime}</span>
                  </div>
                </div>

                {/* Body Text */}
                <div className="text-sm text-gray-700 leading-relaxed font-medium space-y-4 whitespace-pre-wrap">
                  {activeArticle.content}
                </div>

                {/* Hashtags list */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-50">
                  {activeArticle.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-1 bg-slate-50 border border-gray-200 text-[10px] text-gray-500 rounded-lg font-bold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal footer controls */}
              <div className="px-6 py-4 bg-slate-50 border-t border-gray-100 flex justify-between items-center text-xs">
                <span className="text-gray-400 font-medium">📌 Certified clinical validation standards</span>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-black transition-all"
                >
                  Close Article View
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
