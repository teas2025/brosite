import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, Compass } from 'lucide-react';
import Logo from './Logo';

interface HeroProps {
  onLearnMore: () => void;
  onStartCoCreation: () => void;
}

export default function Hero({ onLearnMore, onStartCoCreation }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-brand-beige flex items-center justify-center pt-24 pb-12 overflow-hidden px-5 sm:px-6 md:px-12"
    >
      {/* Decorative Background Grid */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none z-0"></div>

      {/* Editorial Grid Lines - Aesthetic continuous line look */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex justify-between px-12 z-0">
        <div className="w-[1px] h-full bg-brand-charcoal" />
        <div className="w-[1px] h-full bg-brand-charcoal hidden md:block" />
        <div className="w-[1px] h-full bg-brand-charcoal hidden md:block" />
        <div className="w-[1px] h-full bg-brand-charcoal" />
      </div>

      {/* Decorative vertical text on the left */}
      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 vertical-text opacity-25 text-[9px] tracking-[0.4em] font-bold text-brand-charcoal select-none pointer-events-none font-mono hidden sm:block">
        CREATIVE MEDIA SOLUTIONS / HANGZHOU · EST. 2025
      </div>

      {/* Massive Background Typography */}
      <div className="absolute inset-x-0 top-[40%] -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none select-none z-0 overflow-hidden leading-none">
        <span className="text-[18vw] font-black tracking-tighter uppercase text-brand-charcoal/[0.04] leading-none">brooo</span>
        <span className="text-[18vw] font-black tracking-tighter uppercase text-outline opacity-25 leading-none -mt-[4.5vw]">STUDIO</span>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center min-w-0">
        {/* Animated Brand Logo Mark */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <Logo variant="icon" height={100} className="text-brand-charcoal filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]" />
        </motion.div>

        {/* Animated Subtitle / Welcome Accent */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mb-4 flex items-center space-x-2"
        >
          <span className="h-[1px] w-8 bg-brand-gold" />
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-mono font-medium">
            BROOO MEDIA · 不若传媒
          </span>
          <span className="h-[1px] w-8 bg-brand-gold" />
        </motion.div>

        {/* Brand Poem Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-7xl font-sans text-brand-charcoal tracking-tight md:tracking-tighter leading-[1.18] md:leading-[1.08] mb-8 font-black max-w-4xl"
          id="hero-headline"
        >
          <span className="block origin-center transition-transform duration-300 ease-out hover:scale-[1.045] cursor-default">
            与其追求平庸
          </span>
          <span className="block mt-2 text-brand-gold origin-center transition-transform duration-300 ease-out hover:scale-[1.045] cursor-default">
            不若重塑想象
          </span>
        </motion.h1>

        {/* English Creative Manifesto */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="hover-text-soft text-sm md:text-lg text-brand-muted font-light max-w-2xl px-1 mx-auto mb-12 leading-relaxed"
          id="hero-manifesto"
        >
          我们拒绝公式化的工业传播，用最具冲击力的视觉语言，打磨每一份品牌灵感。
          <span className="block mt-2 font-mono text-xs tracking-widest text-brand-gold/70 uppercase">
            Skip mediocrity. Reshape your imagination.
          </span>
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto relative z-20"
          id="hero-actions"
        >
          <button
            onClick={onStartCoCreation}
            className="w-full sm:w-auto px-6 sm:px-8 py-4 bg-brand-charcoal text-brand-beige text-xs font-bold uppercase tracking-widest rounded-full hover:bg-brand-charcoal/90 transition-all duration-300 flex items-center justify-center gap-2 border border-brand-charcoal whitespace-nowrap cursor-pointer hover:scale-[1.03]"
          >
            <span>开启共创计划</span>
          </button>

          <button
            onClick={onLearnMore}
            className="w-full sm:w-auto px-6 sm:px-8 py-4 bg-transparent border border-brand-charcoal/20 text-brand-charcoal text-xs font-bold uppercase tracking-widest rounded-full hover:border-brand-charcoal hover:bg-brand-charcoal/5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Compass className="w-4 h-4 text-brand-charcoal/60" />
            <span>探索先锋案例</span>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center space-y-2 pointer-events-none"
        >
          <span className="text-[9px] font-mono tracking-[0.2em] text-brand-muted uppercase">滚动探索 Scroll</span>
          <div className="w-[1px] h-8 bg-brand-charcoal/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-gold animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
