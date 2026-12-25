import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavLink {
  id: string;
  label: string;
}

const navLinks: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 150;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[var(--ml-midnight)]/95 backdrop-blur-md border-b border-[var(--ml-muted)]/25 shadow-[0_10px_30px_-15px_rgba(10,8,18,0.7)]'
          : 'py-4 bg-[var(--ml-midnight)]/80 backdrop-blur-sm border-b border-[var(--ml-plum)]/30'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Logo: Yousra.QA */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <img
            src={`${import.meta.env.BASE_URL}yousra-qa-logo.png`}
            alt="Yousra.QA logo"
            className="w-9 h-9 rounded-lg object-contain group-hover:scale-105 transition-transform"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[var(--ml-cloud)]">
            Yousra<span className="text-[var(--ml-soft)]">.QA</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[var(--ml-plum)]/45 border border-[var(--ml-muted)]/30"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--ml-midnight)]'
                    : 'text-[var(--ml-soft)] hover:text-[var(--ml-cloud)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--ml-soft)] -z-10"
                  />
                )}
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection('contact')}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--ml-plum)] text-[var(--ml-cloud)] border border-[var(--ml-muted)]/45 hover:bg-[var(--ml-soft)] hover:text-[var(--ml-midnight)] transition-colors cursor-pointer"
          >
            Let’s Connect
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg bg-[var(--ml-plum)]/70 border border-[var(--ml-muted)]/40 text-[var(--ml-cloud)] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-3 p-3 rounded-2xl bg-[var(--ml-midnight)] border border-[var(--ml-muted)]/35 shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--ml-soft)] text-[var(--ml-midnight)] font-semibold'
                        : 'text-[var(--ml-soft)] hover:bg-[var(--ml-plum)]/60 hover:text-[var(--ml-cloud)]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
