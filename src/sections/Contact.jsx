import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Info,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const serviceOptions = [
  'General Dentistry',
  'Teeth Cleaning',
  'Cosmetic Dentistry',
  'Teeth Whitening',
  'Dental Implants',
  'Orthodontics',
  'Root Canal Treatment',
  'Pediatric Dentistry',
  'Dental Crowns and Bridges',
  'Gum Care',
];

const contactTimes = [
  'Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:00 PM)',
];

const socialItems = [
  { label: 'Instagram', icon: Instagram },
  { label: 'Facebook', icon: Facebook },
  { label: 'LinkedIn', icon: Linkedin },
  { label: 'YouTube', icon: Youtube },
];

export default function Contact() {
  const [demoNoticeHighlighted, setDemoNoticeHighlighted] = useState(false);

  const handleDemoSubmit = (event) => {
    event.preventDefault();
    setDemoNoticeHighlighted(true);
  };

  return (
    <section id="contact" className="lumora-section bg-[#FAF9F5]">
      <div className="lumora-container">
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Let's Start a Conversation About Your Smile."
          description="Explore the contact information and enquiry interface presented in this dental clinic website demonstration."
          aos="fade-up"
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Contact Information */}
          <div data-aos="fade-right" className="space-y-6 lg:col-span-5">
            <div className="rounded-[20px] border border-[#E8E8E0] bg-white p-7 shadow-card md:p-8">
              <span className="inline-block rounded-full bg-[#E4EEE8] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#23483D]">
                Fictional Contact Details
              </span>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="icon-badge h-11 w-11 rounded-[10px]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#29332F]">
                      Studio Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#78817B]">
                      Lumora Dental Studio, Wellness Avenue, Coimbatore, Tamil
                      Nadu, India — Demonstration Address.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="icon-badge h-11 w-11 rounded-[10px]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#29332F]">
                      Phone
                    </h3>
                    <p className="mt-1 text-sm text-[#78817B]">+91 XXXXX XXXXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="icon-badge h-11 w-11 rounded-[10px]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#29332F]">
                      Email
                    </h3>
                    <p className="mt-1 text-sm text-[#78817B]">hello@example.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="icon-badge h-11 w-11 rounded-[10px]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#29332F]">
                      Working Hours
                    </h3>
                    <p className="mt-1 text-sm text-[#78817B]">
                      Monday – Saturday: 9:00 AM – 7:00 PM
                    </p>
                    <p className="text-sm text-[#78817B]">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-7 border-t border-[#E8E8E0] pt-6">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#78817B]">
                  Connect (Placeholder Links)
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  {socialItems.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href="#contact"
                        aria-label={`${social.label} placeholder link`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E8E8E0] bg-[#FAF9F5] text-[#23483D] transition-colors hover:border-[#23483D] hover:bg-[#E4EEE8]"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Map Location Placeholder */}
            <div className="relative overflow-hidden rounded-[18px] border border-[#E8E8E0] bg-[#E4EEE8]/70 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#23483D]">
                    Location Concept
                  </span>
                  <p className="mt-1 font-heading text-base font-semibold text-[#29332F]">
                    Coimbatore, Tamil Nadu
                  </p>
                  <p className="mt-1 text-xs text-[#78817B]">
                    Map location placeholder — no real clinic coordinates are
                    represented.
                  </p>
                </div>
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#23483D] shadow-sm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Visual Enquiry Form Interface */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <div className="rounded-[20px] border border-[#E8E8E0] bg-white p-7 shadow-card md:p-10">
              <div
                className={`mb-6 flex items-start gap-3 rounded-[12px] border p-4 text-xs leading-relaxed transition-colors ${
                  demoNoticeHighlighted
                    ? 'border-[#23483D] bg-[#E4EEE8] text-[#23483D]'
                    : 'border-[#E8E8E0] bg-[#FAF9F5] text-[#78817B]'
                }`}
                role="note"
              >
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#23483D]"
                  aria-hidden="true"
                />
                <span>
                  This is a demonstration form. No information is submitted,
                  collected or stored.
                </span>
              </div>

              <form onSubmit={handleDemoSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-full-name"
                      className="mb-1.5 block font-heading text-sm font-medium text-[#29332F]"
                    >
                      Full Name
                    </label>
                    <input
                      id="demo-full-name"
                      name="fullName"
                      type="text"
                      placeholder="e.g. Aarav Nair"
                      className="w-full rounded-[10px] border border-[#E8E8E0] bg-[#FAF9F5] px-4 py-3 text-sm text-[#29332F] placeholder-[#78817B]/70 transition-colors focus:border-[#23483D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="mb-1.5 block font-heading text-sm font-medium text-[#29332F]"
                    >
                      Email Address
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      placeholder="hello@example.com"
                      className="w-full rounded-[10px] border border-[#E8E8E0] bg-[#FAF9F5] px-4 py-3 text-sm text-[#29332F] placeholder-[#78817B]/70 transition-colors focus:border-[#23483D] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="mb-1.5 block font-heading text-sm font-medium text-[#29332F]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="demo-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-[10px] border border-[#E8E8E0] bg-[#FAF9F5] px-4 py-3 text-sm text-[#29332F] placeholder-[#78817B]/70 transition-colors focus:border-[#23483D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-service"
                      className="mb-1.5 block font-heading text-sm font-medium text-[#29332F]"
                    >
                      Service of Interest
                    </label>
                    <select
                      id="demo-service"
                      name="service"
                      defaultValue=""
                      className="w-full rounded-[10px] border border-[#E8E8E0] bg-[#FAF9F5] px-4 py-3 text-sm text-[#29332F] transition-colors focus:border-[#23483D] focus:bg-white focus:outline-none"
                    >
                      <option value="" disabled>
                        Select a treatment category
                      </option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-contact-time"
                    className="mb-1.5 block font-heading text-sm font-medium text-[#29332F]"
                  >
                    Preferred Contact Time
                  </label>
                  <select
                    id="demo-contact-time"
                    name="contactTime"
                    defaultValue=""
                    className="w-full rounded-[10px] border border-[#E8E8E0] bg-[#FAF9F5] px-4 py-3 text-sm text-[#29332F] transition-colors focus:border-[#23483D] focus:bg-white focus:outline-none"
                  >
                    <option value="" disabled>
                      Select preferred time window
                    </option>
                    {contactTimes.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-message"
                    className="mb-1.5 block font-heading text-sm font-medium text-[#29332F]"
                  >
                    Message
                  </label>
                  <textarea
                    id="demo-message"
                    name="message"
                    rows={4}
                    placeholder="Write a sample enquiry note (not transmitted or stored)..."
                    className="w-full resize-none rounded-[10px] border border-[#E8E8E0] bg-[#FAF9F5] px-4 py-3 text-sm text-[#29332F] placeholder-[#78817B]/70 transition-colors focus:border-[#23483D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Send Enquiry (Demo Only)
                  </button>
                  <span className="text-xs text-[#78817B]">
                    Visual preview only — no form submission occurs.
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
