import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  ArrowUp,
} from 'lucide-react';
import Logo from './Logo';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Our Dentists', href: '#dentists' },
  { label: 'Smile Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const dentalServices = [
  { label: 'General Dentistry', href: '#treatments' },
  { label: 'Teeth Cleaning', href: '#treatments' },
  { label: 'Cosmetic Dentistry', href: '#treatments' },
  { label: 'Teeth Whitening', href: '#treatments' },
  { label: 'Orthodontics', href: '#treatments' },
  { label: 'Dental Implants', href: '#treatments' },
];

const socialLinks = [
  { label: 'Instagram (demonstration link)', icon: Instagram, href: '#contact' },
  { label: 'Facebook (demonstration link)', icon: Facebook, href: '#contact' },
  { label: 'LinkedIn (demonstration link)', icon: Linkedin, href: '#contact' },
  { label: 'YouTube (demonstration link)', icon: Youtube, href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#23483D] text-white">
      <div className="lumora-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 font-heading text-sm font-medium tracking-wide text-[#E4EEE8]">
              Confident Smiles. Thoughtful Dentistry.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#91AFA0]">
              A modern dental clinic website concept showcasing personalised oral
              healthcare, contemporary dentistry and a welcoming patient
              experience.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#E4EEE8]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-[#91AFA0] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Dental Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#E4EEE8]">
              Dental Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {dentalServices.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-sm text-[#91AFA0] transition-colors hover:text-white"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#E4EEE8]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#91AFA0]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E4EEE8]" aria-hidden="true" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E4EEE8]" aria-hidden="true" />
                <span>hello@example.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E4EEE8]" aria-hidden="true" />
                <span>Coimbatore, Tamil Nadu, India</span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/15 bg-white/5 text-[#E4EEE8] transition-colors hover:border-[#E4EEE8] hover:bg-white/15 hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 rounded-[12px] border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-[#E4EEE8]/85">
          <strong className="font-semibold text-white">DEMONSTRATION WEBSITE:</strong>{' '}
          Lumora Dental Studio is a fictional dental clinic brand created for
          website design and portfolio presentation. All dentist profiles,
          testimonials, contact information, service claims, statistics and
          business details are illustrative and must not be interpreted as
          verified real-world information.
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#91AFA0] sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-start">
            <span>Copyright &copy; 2026 Lumora Dental Studio.</span>
            <a href="#contact" className="transition-colors hover:text-white">
              Privacy Policy (Placeholder)
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Terms &amp; Conditions (Placeholder)
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/20 px-3.5 py-2 font-heading text-xs font-medium text-[#E4EEE8] transition-all hover:-translate-y-0.5 hover:border-white hover:text-white"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Developer Credit */}
        <p className="mt-6 whitespace-nowrap text-center text-[13px] text-[#E4EEE8]/80 sm:text-[14px]">
          Crafted By{' '}
          <a
            href="https://www.legendaryone.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="legendary-one-link"
          >
            Legendary One
          </a>
        </p>
      </div>
    </footer>
  );
}
