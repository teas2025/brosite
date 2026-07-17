import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Play } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [filter, setFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: '全部作品' },
    { id: 'video', label: '视频制作' },
    { id: 'account', label: '自媒体服务' },
    { id: 'ai-photo', label: 'AI制作' },
  ];

  const filteredProjects = filter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const isDirectVideo = (url?: string) => Boolean(url && /\.(mp4|mov|webm|ogg)(\?|$)/i.test(url));
  const isDirectImage = (url?: string) => Boolean(url && /\.(png|jpe?g|webp|gif)(\?|$)/i.test(url));
  const isPlatformLink = (url?: string) => Boolean(url && /(weixin\.qq\.com|channels\.weixin\.qq\.com|douyin\.com|xiaohongshu\.com|xhslink\.com)/i.test(url));
  const getTitleFontSize = (title: string) => {
    if (title.length >= 18) return '0.62rem';
    if (title.length >= 15) return '0.68rem';
    if (title.length >= 12) return '0.78rem';
    return '0.95rem';
  };

  const canOpenInModal = (project: Project) => {
    if (project.galleryImages?.length) return true;
    const mediaUrl = project.playUrl || project.externalUrl;
    return isDirectVideo(mediaUrl) || isDirectImage(mediaUrl);
  };

  const handleProjectClick = (project: Project) => {
    if (canOpenInModal(project)) {
      setSelectedProject(project);
      return;
    }

    if (project.externalUrl) {
      window.open(project.externalUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="portfolio" className="py-20 md:py-24 bg-brand-beige border-t border-[#EBE8DF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16 border-b border-[#EBE8DF] pb-8">
          <div>
            <span className="text-xs font-mono font-medium tracking-[0.3em] text-brand-gold uppercase block mb-3">
              SELECTED CASES · 精选案例
            </span>
            <h2 className="text-3xl md:text-5xl font-sans text-brand-charcoal font-black tracking-tighter leading-tight origin-left transition-transform duration-300 ease-out hover:scale-[1.035] cursor-default">
              与其纸上谈兵，不若拿作品说话
            </h2>
          </div>
          <div className="mt-2 lg:mt-0 grid grid-cols-4 gap-1 w-full lg:w-[520px] rounded-full bg-[#F5F2EA] p-1 border border-[#EBE8DF]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`min-w-0 h-10 px-1.5 sm:px-3 rounded-full text-[11px] sm:text-sm font-medium tracking-normal whitespace-nowrap transition-all duration-300 cursor-pointer flex items-center justify-center ${
                  filter === cat.id
                    ? 'bg-brand-charcoal text-brand-beige shadow-md shadow-brand-charcoal/10'
                    : 'text-brand-muted hover:text-brand-charcoal'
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-start"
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
                onClick={() => handleProjectClick(project)}
                className="work-card hover-lift-card group relative cursor-pointer bg-brand-beige border border-[#EBE8DF] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-brand-charcoal/[0.06] transition-all duration-500 flex flex-col self-start"
                id={`portfolio-card-${project.id}`}
              >
                {/* Image Container with Hover Zoom & Blur */}
                <div className="relative overflow-hidden bg-[#F5F2EA]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="block w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span className="bg-brand-beige text-brand-charcoal text-xs font-semibold tracking-wider px-4 sm:px-5 py-2.5 rounded-full flex items-center space-x-2 shadow-lg">
                      <span>打开作品</span>
                      {canOpenInModal(project) ? (
                        <Play className="w-3.5 h-3.5 text-brand-gold" />
                      ) : (
                        <ExternalLink className="w-3.5 h-3.5 text-brand-gold" />
                      )}
                    </span>
                  </div>
</div>

                {/* Info Area */}
                <div className="min-h-[64px] px-4 py-3 border-t border-brand-charcoal/25 bg-[#FAF9F6]/60">
                  <div className="min-w-0">
                    <span className="block text-[10px] font-semibold font-mono tracking-widest text-brand-gold uppercase mb-1 origin-left transition-transform duration-300 group-hover:scale-[1.06]">
                      {project.categoryLabel}
                    </span>
                    <h3
                      className="project-title-one-line font-sans text-brand-charcoal font-black tracking-tight leading-snug group-hover:text-brand-gold transition-all duration-300 origin-left group-hover:scale-[1.02]"
                      style={{ fontSize: getTitleFontSize(project.title) }}
                    >
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Media Player Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-brand-charcoal/65 backdrop-blur-md"
              id="project-media-modal"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 18 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-6xl bg-brand-beige rounded-3xl overflow-hidden shadow-2xl border border-brand-beige/40"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#EBE8DF] bg-[#FAF9F6]">
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block mb-1">
                      {selectedProject.categoryLabel}
                    </span>
                    <h4 className="text-base sm:text-xl md:text-2xl font-sans font-black tracking-tight text-brand-charcoal leading-tight line-clamp-2">
                      {selectedProject.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="shrink-0 w-10 h-10 bg-brand-charcoal text-brand-beige rounded-full hover:bg-brand-gold hover:text-brand-charcoal transition-colors duration-300 flex items-center justify-center cursor-pointer"
                    id="close-media-modal-btn"
                    aria-label="关闭作品播放框"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-[#111] p-2 sm:p-3">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black border border-white/10">
                    {selectedProject.galleryImages?.length ? (
                      <div className="h-full w-full overflow-y-auto bg-[#111] p-3 sm:p-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          {selectedProject.galleryImages.map((imageUrl, index) => (
                            <a
                              key={`${selectedProject.id}-gallery-${index}`}
                              href={imageUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="group/image block overflow-hidden rounded-xl border border-white/10 bg-black"
                            >
                              <img
                                src={imageUrl}
                                alt={`${selectedProject.title} ${index + 1}`}
                                className="aspect-video w-full object-contain bg-black transition-transform duration-500 group-hover/image:scale-[1.02]"
                                referrerPolicy="no-referrer"
                              />
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : isDirectVideo(selectedProject.playUrl || selectedProject.externalUrl) ? (
                      <video
                        src={selectedProject.playUrl || selectedProject.externalUrl}
                        className="w-full h-full object-contain bg-black"
                        controls
                        autoPlay
                        playsInline
                      />
                    ) : isDirectImage(selectedProject.playUrl || selectedProject.externalUrl) ? (
                      <img
                        src={selectedProject.playUrl || selectedProject.externalUrl}
                        alt={selectedProject.title}
                        className="w-full h-full object-contain bg-black"
                        referrerPolicy="no-referrer"
                      />
                    ) : selectedProject.externalUrl && !isPlatformLink(selectedProject.externalUrl) ? (
                      <iframe
                        src={selectedProject.externalUrl}
                        title={selectedProject.title}
                        className="w-full h-full bg-white"
                        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black text-brand-beige p-8 text-center">
                        <div className="w-16 h-16 rounded-full border border-brand-beige/20 flex items-center justify-center">
                          <Play className="w-7 h-7 text-brand-gold" />
                        </div>
                        <div className="max-w-md">
                          <h5 className="text-lg md:text-2xl font-black tracking-tight mb-3">{selectedProject.title}</h5>
                          <p className="text-xs md:text-sm text-brand-beige/70 leading-relaxed">
                            当前平台链接限制官网内嵌播放。添加 mp4/mov 直链或上传原视频后，这里会直接播放作品。
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-[#FAF9F6] border-t border-[#EBE8DF]">
                  <p className="text-xs text-brand-muted leading-relaxed">
                    若平台限制内嵌播放，可点击右侧按钮在原平台查看完整作品。
                  </p>
                  {selectedProject.externalUrl && (
                    <a
                      href={selectedProject.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 inline-flex items-center justify-center gap-2 bg-brand-charcoal hover:bg-brand-charcoal/90 text-brand-beige text-xs font-semibold tracking-wider px-5 py-2.5 rounded-full transition-colors duration-300"
                    >
                      <span>打开作品链接</span>
                      <ExternalLink className="w-3.5 h-3.5 text-brand-gold" />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
