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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#EBE8DF] pb-8">
          <div className="max-w-xl">
            <span className="text-xs font-mono font-medium tracking-[0.3em] text-brand-gold uppercase block mb-3">
              OUR STATEMENT · 品牌宣言
            </span>
            <h2 className="text-3xl md:text-5xl font-sans text-brand-charcoal font-black tracking-tighter leading-tight">
              为什么是“不若” (brooo)？
            </h2>
          </div>
          <div className="mt-4 md:mt-0 max-w-sm">
            <p className="text-xs md:text-sm text-brand-muted leading-relaxed font-light">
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
              className="bg-brand-beige border border-[#EBE8DF] p-8 md:p-10 rounded-3xl flex flex-col justify-between group hover:shadow-xl hover:shadow-brand-charcoal/[0.02] hover:-translate-y-1 transition-all duration-500"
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
                  <span className="text-brand-charcoal font-semibold mt-1">
                    {item.suffix}。
                  </span>
                </h3>

                {/* English Manifesto */}
                <p className="text-xs font-mono text-brand-gold tracking-wider uppercase mb-6 leading-relaxed">
                  {item.english}
                </p>
              </div>

              {/* In-depth rationale */}
              <p className="text-sm text-brand-muted leading-relaxed font-light border-t border-[#EBE8DF]/60 pt-6">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Graphic Interlude / Brand Concept Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-20 border border-brand-charcoal/10 rounded-3xl p-8 md:p-16 bg-brand-charcoal text-brand-beige relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Subtle line decoration */}
          <div className="absolute right-[-20%] bottom-[-20%] w-96 h-96 bg-brand-beige/5 rounded-full pointer-events-none blur-xl" />

          <div className="max-w-2xl relative z-10">
            <span className="text-brand-gold font-mono text-[10px] tracking-[0.3em] uppercase block mb-3">
              CREATIVE VISION · 团队寓意
            </span>
            <p className="text-xl md:text-2xl font-serif font-light leading-relaxed">
              “logo中的三个相连人像，代表了我们三位联合创始人与每一个创作者、每一个合作品牌紧密连接、共同成就的决心。”
            </p>
            <div className="mt-6 flex items-center space-x-3">
              <span className="h-[1.5px] w-6 bg-brand-gold" />
              <span className="text-xs text-brand-gold font-medium tracking-wider">不若传媒主创团队</span>
            </div>
          </div>

          <div className="relative z-10 bg-brand-beige/5 border border-brand-beige/10 p-6 rounded-2xl max-w-xs text-center backdrop-blur-xs">
            <p className="text-4xl font-serif text-brand-gold font-bold mb-1">3<span className="text-lg">O</span>s</p>
            <p className="text-xs font-mono tracking-widest text-brand-beige/70 uppercase mb-3">
              Philosophy of "brooo"
            </p>
            <div className="text-[11px] text-brand-beige/60 space-y-1 text-left border-t border-brand-beige/15 pt-3">
              <p>· <span className="text-brand-gold font-medium font-mono">Origin</span> (原创)：与其模仿，不若原创。</p>
              <p>· <span className="text-brand-gold font-medium font-mono">Outline</span> (突破)：与其盲从，不若颠覆。</p>
              <p>· <span className="text-brand-gold font-medium font-mono">Outcome</span> (纯粹)：与其妥协，不若极致。</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
