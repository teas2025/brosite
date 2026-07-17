import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Sun, Moon } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onStartCoCreation: () => void;
  theme?: 'dark' | 'light';
  toggleTheme?: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onStartCoCreation, theme, toggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll listener to toggle translucent state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: '首页', eng: 'Home' },
    { id: 'philosophy', label: '理念', eng: 'Philosophy' },
    { id: 'portfolio', label: '案例', eng: 'Case Studies' },
    { id: 'services', label: '服务', eng: 'Services' },
    { id: 'brief-builder', label: '灵感共创', eng: 'Co-creation' },
  ];

  const handleNavItemClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-brand-beige/85 backdrop-blur-md border-b border-[#EBE8DF] py-3 shadow-xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <button
          onClick={() => handleNavItemClick('hero')}
          className="flex items-center space-x-3 cursor-pointer group focus:outline-hidden"
          id="nav-logo-btn"
        >
          <Logo variant="icon" height={38} className="text-brand-charcoal group-hover:scale-105 transition-transform duration-300" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-sm font-semibold tracking-[0.2em] font-sans text-brand-charcoal">BROOO</span>
            <span className="text-[10px] font-medium tracking-[0.1em] text-brand-gold mt-0.5">不若传媒</span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavItemClick(item.id)}
              className={`relative py-2 text-sm xl:text-[15px] whitespace-nowrap font-medium transition-colors duration-300 cursor-pointer focus:outline-hidden group ${
                activeTab === item.id ? 'text-brand-charcoal font-semibold' : 'text-brand-muted hover:text-brand-charcoal'
              }`}
              id={`nav-item-${item.id}`}
            >
              <span>{item.label}</span>
              {/* Active Underline Effect */}
              <span
                className={`absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold origin-left transition-transform duration-300 ${
                  activeTab === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4">
          {/* Subtle Theme Toggle Button */}
          {toggleTheme && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-brand-charcoal/10 hover:bg-brand-charcoal/5 transition-all text-brand-charcoal cursor-pointer flex items-center justify-center hover:scale-105"
              title={theme === 'dark' ? '切换至明亮模式 Switch to Light Mode' : '切换至暗色模式 Switch to Dark Mode'}
              id="theme-toggle-btn"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-brand-gold animate-[spin_10s_linear_infinite]" />
              ) : (
                <Moon className="w-4 h-4 text-brand-charcoal" />
              )}
            </button>
          )}

          <button
            onClick={onStartCoCreation}
            className="relative overflow-hidden bg-brand-charcoal hover:bg-brand-charcoal/90 text-brand-beige text-xs font-semibold tracking-wider px-4 xl:px-5 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 hover:shadow-lg hover:shadow-brand-charcoal/10 cursor-pointer flex items-center justify-center space-x-2 border border-brand-charcoal"
            id="nav-action-btn"
          >
            <span>开启共创计划</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-brand-charcoal hover:bg-[#EBE8DF] rounded-md transition-colors"
            aria-label="Toggle menu"
            id="nav-mobile-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-72 bg-brand-beige border-l border-[#EBE8DF] shadow-2xl p-6 transition-transform duration-500 lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full justify-between pt-16">
          <div className="space-y-6">
            <div className="border-b border-[#EBE8DF] pb-4 mb-4">
              <span className="text-xs font-semibold tracking-[0.2em] text-brand-muted uppercase">导航菜单 MENU</span>
            </div>
            
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavItemClick(item.id)}
                  className={`flex items-center justify-between py-2 text-left text-lg font-medium border-b border-transparent hover:border-[#EBE8DF] ${
                    activeTab === item.id ? 'text-brand-gold pl-2' : 'text-brand-charcoal hover:text-brand-gold'
                  } transition-all duration-300`}
                >
                  <span className="font-serif">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {toggleTheme && (
              <button
                onClick={toggleTheme}
                className="w-full py-2.5 px-4 rounded-full border border-brand-charcoal/10 flex items-center justify-center space-x-2 text-xs font-semibold text-brand-charcoal hover:bg-brand-charcoal/5 transition-all cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-brand-gold" />
                    <span>切换至明亮模式 (Light Mode)</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-brand-charcoal" />
                    <span>切换至深邃模式 (Dark Mode)</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onStartCoCreation();
              }}
              className="w-full bg-brand-charcoal text-brand-beige text-sm font-semibold tracking-wider py-3 rounded-full flex items-center justify-center space-x-2 border border-brand-charcoal"
            >
              <span>开启共创计划</span>
            </button>
            <div className="text-center">
              <span className="text-[10px] text-brand-muted font-mono tracking-wider">
                © {new Date().getFullYear()} BROOO MEDIA.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Background Dim Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </nav>
  );
}
