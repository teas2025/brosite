import React from 'react';
import Logo from './Logo';
import { Mail, Phone, MapPin, Sparkles, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-beige text-brand-charcoal border-t border-brand-charcoal/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-brand-charcoal/10">
          
          {/* Column 1: Main Brand Logo Info */}
          <div className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
            <div className="flex items-center justify-center md:justify-start">
              <Logo variant="full" height={80} className="text-brand-charcoal" />
            </div>
          </div>

          {/* Column 2: Contact Channels (Expanded to match the new balanced layout) */}
          <div className="md:col-span-6 space-y-4 text-center md:text-left flex flex-col items-center md:items-start md:pl-12">
            <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block">联系合作 COOPERATION</span>
            <div className="space-y-4 text-xs text-brand-charcoal opacity-75 font-light w-full flex flex-col items-center md:items-start">
              <div className="flex items-center space-x-3 justify-center md:justify-start">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <span className="font-mono text-sm">lumi.qiu@broo.media</span>
              </div>
              <div className="flex items-start space-x-3 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-sm">杭州市西湖区润丰园区3号楼6002</span>
              </div>
            </div>
          </div>

        </div>

        {/* Brand statement & bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-brand-charcoal opacity-50 font-light gap-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
            <span className="font-serif italic text-brand-gold">“与其模仿，不若原创。与其妥协，不若独树一帜。”</span>
          </div>
          <div className="text-center md:text-right font-mono space-y-1">
            <p>© {currentYear} BROOO MEDIA. 杭州不若传媒有限公司 版权所有</p>
            <p className="text-[9px] text-brand-charcoal opacity-30">浙ICP备25030003号-1</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
