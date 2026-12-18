import React from 'react';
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

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-charcoal text-gray-400 mt-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-3xl font-bold tracking-tight">
                <span className="text-white">CHRIST</span>
                <span className="text-primary">VILLA</span>
              </h2>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              &ldquo;Whatever you do to the least of these brethren, you do it for
              me&rdquo; (MT. 25:40)
            </p>
            <h6 className="text-white text-xs uppercase tracking-[4px] font-semibold mt-6 mb-3">
              Follow Us
            </h6>
            <div className="flex space-x-2">
              {[Twitter, Facebook, Linkedin, Instagram].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#social"
                  className="w-9 h-9 border border-primary text-primary hover:bg-primary hover:text-white flex items-center justify-center rounded transition"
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
                    className="inline-flex items-center hover:text-primary transition"
                  >
                    <ChevronRight className="w-4 h-4 mr-1.5 text-primary" />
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
                    className="inline-flex items-center hover:text-primary transition"
                  >
                    <ChevronRight className="w-4 h-4 mr-1.5 text-primary" />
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
                  Christ Villa Poor Homes, Ramavarmapuram (P.O), Thrissur-680631,
                  Kerala, India.
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>0487-2332017, 9446035530, 9446035531</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>christvillapoorhomes@gmail.com</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-3">
          <p>
            Copyright &copy; {new Date().getFullYear()}{' '}
            <span className="text-primary font-medium">Christ Villa Poor Home</span>.
            All Rights Reserved.
          </p>
          <p>Archdiocese of Thrissur &bull; Built on MERN Stack</p>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-primary hover:bg-primary-dark text-white rounded shadow-lg flex items-center justify-center transition"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
