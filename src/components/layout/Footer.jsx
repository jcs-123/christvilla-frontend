import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  ArrowUp,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from 'lucide-react';
import ScrollReveal from '../common/ScrollReveal';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-charcoal text-gray-400 mt-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <ScrollReveal animation="fade-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <Link to="/" className="inline-block mb-4">
                <h2 className="text-3xl font-bold tracking-tight">
                  <span className="text-white">CHRIST</span>
                  <span className="text-primary">VILLA</span>
                </h2>
              </Link>
              <p className="text-sm leading-relaxed text-gray-400">
                &ldquo;Whatever you do to the least of these brethren, you do it for
                me.&rdquo; (Mt. 25:40)
              </p>
              <h6 className="text-white text-xs uppercase tracking-[4px] font-semibold mt-6 mb-3">
                Follow Us
              </h6>
              <div className="flex space-x-2">
                {[
                  { Icon: Twitter, label: 'Twitter' },
                  { Icon: Facebook, label: 'Facebook' },
                  { Icon: Linkedin, label: 'LinkedIn' },
                  { Icon: Instagram, label: 'Instagram' },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#social"
                    aria-label={label}
                    className="w-9 h-9 border border-primary/80 text-primary hover:bg-primary hover:text-white flex items-center justify-center rounded-lg transition-colors duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-white text-sm uppercase tracking-[4px] font-semibold mb-5">
                Our Services
              </h5>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Christ Villa Poor Home', to: '/about' },
                  { label: 'Board of Directors', to: '/BoardOfDirectors' },
                  { label: 'Former Directors', to: '/FormerDirectors' },
                  { label: 'Donation', to: '/Donation' },
                  { label: 'Contact', to: '/contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center hover:text-primary transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 mr-1.5 text-primary shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-white text-sm uppercase tracking-[4px] font-semibold mb-5">
                Useful Links
              </h5>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Today's Birthdays", to: '/Birthdays' },
                  { label: 'Documents Needed', to: '/DocumentsNeeded' },
                  {
                    label: "Today's Sponsors & Prayers",
                    to: '/sponsorsAndPrayerIntentions',
                  },
                  { label: 'Sisters Who Worked Here', to: '/Sisters' },
                  { label: 'Trust Members', to: '/TrustMembers' },
                  { label: 'Admin Portal', to: '/admin/login' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center hover:text-primary transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 mr-1.5 text-primary shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-white text-sm uppercase tracking-[4px] font-semibold mb-5">
                Contact Us
              </h5>
              <div className="space-y-3 text-sm">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>
                    Christ Villa Poor Home, Ramavarmapuram (P.O), Thrissur - 680631,
                    Kerala, India.
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>0487-2332017, 9446035530, 9446035531</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span className="break-all">christvillapoorhomes@gmail.com</span>
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-3 text-center sm:text-left">
          <p>
            Copyright &copy; {new Date().getFullYear()}{' '}
            <span className="text-primary font-medium">Christ Villa Poor Home</span>.
            All Rights Reserved.
          </p>
          <p>Archdiocese of Thrissur &bull; Serving Since 1947</p>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-11 h-11 bg-primary hover:bg-primary-dark text-white rounded-xl shadow-lg flex items-center justify-center transition-all duration-300 ${
          showTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
