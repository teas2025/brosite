import React from 'react';
import { motion } from 'motion/react';
import { CORE_PHILOSOPHY } from '../data';
import { Award, Target, Sparkles } from 'lucide-react';

export default function Philosophy() {
  const icons = [
    <Sparkles className="w-5 h-5 text-brand-gold" />,
    <Target className="w-5 h-5 text-brand-gold" />,
    <Award className="w-5 h-5 text-brand-gold" />
  ];

  return (
    <section id="philosophy" className="py-24 bg-[#F5F2EA] border-t border-[#EBE8DF]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 mb-16 border-b border-[#EBE8DF] pb-8">
          <div className="w-full">
            <span className="text-xs font-mono font-medium tracking-[0.3em] text-brand-gold uppercase block mb-3">
              OUR STATEMENT · 品牌宣言
            </span>
            <h2 className="text-[clamp(1.05rem,4.6vw,3rem)] font-sans text-brand-charcoal font-black tracking-tight leading-tight whitespace-nowrap origin-left transition-transform duration-300 ease-out hover:scale-[1.025] cursor-default">
              为什么是“不若” (brooo)？
            </h2>
          </div>
          <div className="w-full">
            <p className="hover-text-soft text-xs md:text-sm text-brand-muted leading-relaxed font-light">
              《庄子·逍遥游》有云：“与其誉之不若两忘而化其道。” 在碎片化与算法横行的信息时代，与其追逐暂时的喧嚣，不若回归好内容的本质。
            </p>
          </div>
        </div>

        {/* Philosophy Stagger Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {CORE_PHILOSOPHY.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="hover-lift-card bg-brand-beige border border-[#EBE8DF] p-8 md:p-10 rounded-3xl flex flex-col justify-between group hover:shadow-xl hover:shadow-brand-charcoal/[0.04] transition-all duration-500"
              id={`philosophy-card-${index}`}
            >
              <div>
                {/* Accent Icon & Index Number */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-10 h-10 bg-[#F5F2EA] rounded-xl flex items-center justify-center border border-[#EBE8DF]">
                    {icons[index]}
                  </div>
                  <span className="text-4xl font-serif text-brand-gold/30 font-bold group-hover:text-brand-gold/70 transition-colors duration-500">
                    0{index + 1}
                  </span>
                </div>

                {/* Main Slogan in Chinese */}
                <h3 className="text-2xl md:text-3xl font-sans mb-4 flex flex-col tracking-tight">
                  <span className="text-sm font-sans text-brand-muted font-light line-through decoration-brand-gold/40 decoration-[1.5px] mr-2">
                    {item.prefix}，
                  </span>
                  <span className="text-brand-charcoal font-semibold mt-1 origin-left transition-transform duration-300 group-hover:scale-[1.05]">
                    {item.suffix}。
                  </span>
                </h3>

                {/* English Manifesto */}
                <p className="text-xs font-mono text-brand-gold tracking-wider uppercase mb-6 leading-relaxed">
                  {item.english}
                </p>
              </div>

              {/* In-depth rationale */}
              <p className="text-sm text-brand-muted leading-relaxed font-light border-t border-[#EBE8DF]/60 pt-6 origin-left transition-transform duration-300 group-hover:scale-[1.025]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Company Introduction */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-20 border border-brand-charcoal/10 rounded-3xl p-8 md:p-12 bg-brand-charcoal text-brand-beige relative overflow-hidden"
        >
          <p className="hover-text-soft relative z-10 text-sm md:text-base font-sans font-light leading-8 md:leading-9 text-brand-beige/90 max-w-5xl">
            不若传媒是充满先锋创造力的初创型内容传媒机构。由三位00后青年合伙人联合创立。我们兼具新生代审美视野、成熟落地执行能力，打破传统传媒行业固化套路，融合实拍影视、新媒体运营、AI智能创作三大业务板块，拒绝流水线模板化量产内容，以年轻化视角读懂当下流量市场，以专业落地能力承接商业需求，兼顾高级视觉质感与真实转化效果，为各行各业品牌打造高适配、高活力、高性价比的一站式内容解决方案。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
