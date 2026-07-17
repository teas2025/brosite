import React from 'react';
import { motion } from 'motion/react';
import { Film, Palette, Megaphone, Sparkles, Check, ArrowRight, TrendingUp, Cpu } from 'lucide-react';
import { SERVICES } from '../data';

export default function ServicesSection() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Film':
        return <Film className="w-6 h-6 text-brand-gold" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-brand-gold" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-brand-gold" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-brand-gold" />;
      default:
        return <Film className="w-6 h-6 text-brand-gold" />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-24 bg-[#FAF9F6] border-t border-[#EBE8DF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16 border-b border-[#EBE8DF] pb-8">
          <div className="max-w-4xl">
            <span className="text-xs font-mono font-medium tracking-[0.3em] text-brand-gold uppercase block mb-3">
              WHAT WE DO · 服务范畴
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-sans text-brand-charcoal font-black tracking-tight leading-tight max-w-4xl origin-left transition-transform duration-300 ease-out hover:scale-[1.035] cursor-default">
              全域视听与创意爆发解决方案
            </h2>
          </div>
          <div className="max-w-md lg:max-w-sm">
            <p className="hover-text-soft text-xs md:text-sm text-brand-muted leading-relaxed font-light">
              我们围绕品牌生长的全生命周期，提供高品级视听制作与精细化数字引爆服务，实现“有声量、更具美感”的商业破圈。
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6" id="services-grid">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="hover-lift-card bg-brand-beige border border-[#EBE8DF] rounded-3xl p-6 lg:p-7 xl:p-8 hover:shadow-xl hover:shadow-brand-charcoal/[0.04] hover:border-brand-gold/30 transition-all duration-500 flex flex-col justify-between group relative overflow-hidden min-w-0"
              id={`service-card-${service.id}`}
            >
              {/* Top Accent Icon & Titles */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-8">
                  <div className="w-12 h-12 bg-[#F5F2EA] rounded-2xl flex items-center justify-center border border-[#EBE8DF] group-hover:scale-105 group-hover:bg-brand-charcoal group-hover:border-brand-charcoal transition-all duration-500">
                    <span className="group-hover:text-brand-gold transition-colors duration-500">
                      {getIcon(service.iconName)}
                    </span>
                  </div>
                  <span className="text-xs font-mono tracking-widest text-brand-muted/70 group-hover:text-brand-gold transition-colors duration-500 whitespace-nowrap">
                    SERVICE 0{index + 1}
                  </span>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl md:text-2xl font-sans font-black tracking-tight text-brand-charcoal mb-1 leading-tight origin-left transition-transform duration-300 group-hover:scale-[1.05]">
                    {service.title}
                  </h3>
                  <span className="text-xs font-mono text-brand-gold uppercase tracking-wider block leading-relaxed origin-left transition-transform duration-300 group-hover:scale-[1.04]">
                    {service.englishTitle}
                  </span>
                </div>

                <p className="text-sm text-brand-muted leading-relaxed font-light mb-8 origin-left transition-transform duration-300 group-hover:scale-[1.025]">
                  {service.description}
                </p>
              </div>

              {/* Deliverables List */}
              <div className="border-t border-[#EBE8DF]/60 pt-6 mt-auto">
                <span className="text-[10px] font-mono tracking-widest text-brand-muted uppercase block mb-4">交付成果与产出 DELIVERABLES</span>
                <ul className="grid grid-cols-1 gap-3">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs text-brand-charcoal font-light leading-relaxed">
                      <Check className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom decorative subtle overlay */}
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-tl-full translate-x-6 translate-y-6 group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Dynamic CTA Banner */}
        <div className="mt-12 md:mt-16 bg-[#FAF6EE] border border-brand-gold/15 rounded-3xl p-6 md:p-8 text-center max-w-4xl mx-auto">
          <p className="text-sm md:text-base text-brand-charcoal font-serif font-medium mb-3">
            “不做流水线的堆砌，只做量身定制的破圈方案。”
          </p>
          <p className="text-xs text-brand-muted font-light mb-6">
            根据您的具体商业目的、预算和行业深度，不若传媒主创团队将直接对接，为您输出定制的整合策划案。
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('brief-builder');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex max-w-full items-center justify-center gap-2 bg-brand-charcoal hover:bg-brand-charcoal/90 text-brand-beige text-xs font-semibold tracking-wider px-5 sm:px-6 py-3 rounded-full transition-all duration-300 shadow-md cursor-pointer"
          >
            <span>预约一对一创意诊断</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
          </button>
        </div>
      </div>
    </section>
  );
}
