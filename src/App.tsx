import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Portfolio from './components/Portfolio';
import ServicesSection from './components/ServicesSection';
import CreativePlanner from './components/CreativePlanner';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('hero');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      return mediaQuery.matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  // Automatically listen and sync with system-wide dark/light preferences
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
      return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    } else {
      mediaQuery.addListener(handleSystemThemeChange);
      return () => mediaQuery.removeListener(handleSystemThemeChange);
    }
  }, []);

  // Interactive Scroll Spy: updates active navigation tab as user scrolls through sections
  useEffect(() => {
    const sections = ['hero', 'philosophy', 'portfolio', 'services', 'brief-builder'];
    
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 160; // offset of header and padding
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleScrollToCoCreation = () => {
    setActiveTab('brief-builder');
    const el = document.getElementById('brief-builder');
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

  const handleScrollToPortfolio = () => {
    setActiveTab('portfolio');
    const el = document.getElementById('portfolio');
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
    <div className={`${theme === 'dark' ? 'dark-theme' : 'light-theme'} min-h-screen bg-brand-beige text-brand-charcoal selection:bg-brand-gold selection:text-brand-charcoal overflow-x-hidden antialiased font-sans`}>
      {/* Floating Translucent Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onStartCoCreation={handleScrollToCoCreation} 
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Single Page Sections */}
      <main>
        {/* Cinematic Landing Section */}
        <Hero 
          onLearnMore={handleScrollToPortfolio} 
          onStartCoCreation={handleScrollToCoCreation} 
        />

        {/* Deep Brand Philosophy */}
        <Philosophy />

        {/* Filterable Media Works Case Studies */}
        <Portfolio />

        {/* Dynamic Capability & Deliverables Block */}
        <ServicesSection />

        {/* Step-by-step Interactive Brief Planner */}
        <CreativePlanner />
      </main>

      {/* Editorial Slogan Centered Footer */}
      <Footer />
    </div>
  );
}

