import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';

const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Treatments', href: '#treatments', id: 'treatments' },
  { label: 'Our Dentists', href: '#dentists', id: 'dentists' },
  { label: 'Smile Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#E8E8E0] transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9F5]/95 shadow-[0_8px_30px_rgba(35,72,61,0.06)] backdrop-blur-md'
          : 'bg-[#FAF9F5]'
      }`}
    >
      <div className="lumora-container flex h-20 items-center justify-between gap-4">
        <a
          href="#home"
          aria-label="Lumora Dental Studio Home"
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#23483D]"
        >
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link-underline font-body text-[14.5px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'is-active text-[#23483D]'
                    : 'text-[#29332F] hover:text-[#23483D]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href="#contact"
            variant="primary"
            className="px-5 py-2.5 text-sm"
            ariaLabel="Book a Consultation (demonstration scroll to contact section)"
          >
            Book a Consultation
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#E8E8E0] bg-white text-[#23483D] transition-colors hover:bg-[#E4EEE8] lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-[#E8E8E0] bg-[#FAF9F5] transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <nav
          className="lumora-container flex flex-col gap-1 py-5"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={handleNavClick}
                className={`rounded-sm px-3 py-2.5 font-body text-[15px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#E4EEE8] text-[#23483D]'
                    : 'text-[#29332F] hover:bg-[#E4EEE8]/60 hover:text-[#23483D]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="mt-3 border-t border-[#E8E8E0] pt-4">
            <Button
              href="#contact"
              onClick={handleNavClick}
              variant="primary"
              className="w-full justify-center"
            >
              Book a Consultation
            </Button>
            <p className="mt-2 text-center text-xs text-[#78817B]">
              Visual demonstration only — scrolls to contact section.
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
