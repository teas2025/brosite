import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Clock, Award, X, Sparkles, Target, Compass } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [filter, setFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: '全部作品' },
    { id: 'video', label: '影视与视频' },
    { id: 'account', label: '账号代运营' },
    { id: 'creator', label: '红人孵化' },
    { id: 'ai-photo', label: 'AI与拍摄' },
  ];

  const filteredProjects = filter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-brand-beige border-t border-[#EBE8DF]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#EBE8DF] pb-8">
          <div>
            <span className="text-xs font-mono font-medium tracking-[0.3em] text-brand-gold uppercase block mb-3">
              SELECTED CASES · 精选案例
            </span>
            <h2 className="text-3xl md:text-5xl font-sans text-brand-charcoal font-black tracking-tighter leading-tight">
              与其纸上谈兵，不若拿作品说话
            </h2>
          </div>
          <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider transition-all duration-300 cursor-pointer ${
                  filter === cat.id
                    ? 'bg-brand-charcoal text-brand-beige shadow-md shadow-brand-charcoal/10'
                    : 'bg-[#F5F2EA] text-brand-muted border border-transparent hover:border-brand-charcoal/20 hover:text-brand-charcoal'
                }`}
                id={`portfolio-filter-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedProject(project)}
                className="group relative cursor-pointer bg-brand-beige border border-[#EBE8DF] rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-brand-charcoal/[0.03] transition-all duration-500 flex flex-col justify-between"
                id={`portfolio-card-${project.id}`}
              >
                {/* Image Container with Hover Zoom & Blur */}
                <div className="relative aspect-4/3 overflow-hidden bg-[#F5F2EA]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-xs">
                    <span className="bg-brand-beige text-brand-charcoal text-xs font-semibold tracking-widest px-5 py-2.5 rounded-full flex items-center space-x-2 shadow-lg">
                      <span>浏览案例详情</span>
                      <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                    </span>
                  </div>
                  
                  {/* Category Label Overlay */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-beige/90 backdrop-blur-md border border-[#EBE8DF] text-[10px] font-semibold font-mono tracking-widest text-brand-gold px-3.5 py-1.5 rounded-full uppercase">
                      {project.categoryLabel}
                    </span>
                  </div>
                  
                  {/* Campaign Year */}
                  <div className="absolute bottom-4 right-4">
                    <span className="bg-brand-charcoal/75 backdrop-blur-md text-brand-beige text-[10px] font-mono tracking-widest px-3 py-1 rounded-full">
                      CASE STUDY · {project.details.year}
                    </span>
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] font-mono font-medium tracking-widest text-brand-gold uppercase block mb-2">
                      CLIENT / {project.client}
                    </span>
                    <h3 className="text-xl md:text-2xl font-sans text-brand-charcoal font-black tracking-tight mb-3 leading-snug group-hover:text-brand-gold transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xs md:text-sm text-brand-muted font-light leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-6 border-t border-[#EBE8DF] pt-4">
                    {project.details.tags.slice(0, 3).map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="bg-[#F5F2EA] text-brand-muted text-[10px] font-mono px-2.5 py-1 rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                    {project.details.tags.length > 3 && (
                      <span className="bg-[#F5F2EA] text-brand-gold text-[10px] font-mono px-2 py-1 rounded-md">
                        +{project.details.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Project Modal Dialog */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-md overflow-y-auto"
              id="project-detail-modal"
            >
              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="bg-brand-beige rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#EBE8DF]"
              >
                {/* Modal Header/Banner */}
                <div className="relative aspect-16/9 md:aspect-21/9 min-h-[180px] bg-[#F5F2EA]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/40 to-transparent" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 bg-brand-beige/90 backdrop-blur-md text-brand-charcoal rounded-full hover:bg-brand-gold hover:text-brand-beige transition-colors duration-300 shadow-lg cursor-pointer"
                    id="close-modal-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Header text content */}
                  <div className="absolute bottom-6 left-6 md:left-10 text-brand-beige">
                    <span className="bg-brand-gold text-brand-charcoal text-[9px] font-semibold tracking-[0.2em] px-3 py-1 rounded-full uppercase font-mono mb-2 inline-block">
                      {selectedProject.categoryLabel}
                    </span>
                    <h4 className="text-xl md:text-3xl font-sans font-black tracking-tight leading-tight">
                      {selectedProject.title}
                    </h4>
                  </div>
                </div>

                {/* Modal Body Content (Scrollable) */}
                <div className="p-6 md:p-10 overflow-y-auto space-y-8 flex-1">
                  {/* Client & Meta */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-[#EBE8DF] pb-6 text-sm">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-brand-muted uppercase block">合作客户 CLIENT</span>
                      <span className="font-semibold text-brand-charcoal mt-1 block">{selectedProject.client}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-brand-muted uppercase block">发布年份 YEAR</span>
                      <span className="font-semibold text-brand-charcoal mt-1 block">{selectedProject.details.year}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-brand-muted uppercase block">核心定位 CONCEPT</span>
                      <span className="font-semibold text-brand-gold mt-1 block">不若/brooo</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-brand-muted uppercase block">创作周期 DURATION</span>
                      <span className="font-semibold text-brand-charcoal mt-1 block">30 - 45 Days</span>
                    </div>
                  </div>

                  {/* Breakdown of Challenge, Strategy, Results */}
                  <div className="space-y-6">
                    {/* Challenge Block */}
                    <div className="flex flex-col md:flex-row md:gap-8 items-start">
                      <div className="md:w-1/4 flex items-center space-x-2 text-brand-muted mb-2 md:mb-0">
                        <Compass className="w-4 h-4 text-brand-gold" />
                        <span className="text-xs font-mono font-medium tracking-wider uppercase">品牌痛点 CHALLENGE</span>
                      </div>
                      <div className="md:w-3/4">
                        <p className="text-sm text-brand-charcoal leading-relaxed font-light">
                          {selectedProject.details.challenge}
                        </p>
                      </div>
                    </div>

                    {/* Strategy Block */}
                    <div className="flex flex-col md:flex-row md:gap-8 items-start border-t border-[#EBE8DF]/50 pt-6">
                      <div className="md:w-1/4 flex items-center space-x-2 text-brand-muted mb-2 md:mb-0">
                        <Target className="w-4 h-4 text-brand-gold" />
                        <span className="text-xs font-mono font-medium tracking-wider uppercase">创意战略 STRATEGY</span>
                      </div>
                      <div className="md:w-3/4">
                        <p className="text-sm text-brand-charcoal leading-relaxed font-light">
                          {selectedProject.details.strategy}
                        </p>
                      </div>
                    </div>

                    {/* Result Block */}
                    <div className="flex flex-col md:flex-row md:gap-8 items-start border-t border-[#EBE8DF]/50 pt-6">
                      <div className="md:w-1/4 flex items-center space-x-2 text-brand-muted mb-2 md:mb-0">
                        <Sparkles className="w-4 h-4 text-brand-gold" />
                        <span className="text-xs font-mono font-medium tracking-wider uppercase">实效成果 OUTCOME</span>
                      </div>
                      <div className="md:w-3/4 bg-[#FAF6EE] p-5 rounded-2xl border border-brand-gold/15">
                        <p className="text-sm text-brand-charcoal leading-relaxed font-medium">
                          {selectedProject.details.result}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Tags Panel */}
                  <div className="border-t border-[#EBE8DF] pt-6">
                    <span className="text-[10px] font-mono tracking-widest text-brand-muted uppercase block mb-3">案例标签 CAMPAIGN TAGS</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.details.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-[#F5F2EA] border border-[#EBE8DF] text-brand-charcoal text-xs px-3.5 py-1.5 rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 bg-[#FAF6EE] border-t border-[#EBE8DF] flex justify-between items-center">
                  <span className="text-xs text-brand-muted font-light">与其观摩，不若即刻开启您的品牌重塑</span>
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      const el = document.getElementById('brief-builder');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-brand-charcoal hover:bg-brand-charcoal/90 text-brand-beige text-xs font-semibold tracking-wider px-5 py-2.5 rounded-full transition-colors duration-300"
                  >
                    与 brooo 共创项目
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
