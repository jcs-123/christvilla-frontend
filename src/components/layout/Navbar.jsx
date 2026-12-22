import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Mail,
  Phone,
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';

const navDropdowns = [
  {
    label: 'Origin',
    items: [
      { label: 'Christ Villa Poor Home', to: '/about' },
      { label: 'Mamma Margaret Home', to: '/mamma' },
      { label: "St. Vincent's Orphanage", to: '/orphanage' },
    ],
  },
  {
    label: 'Administration',
    items: [
      { label: 'Board of Directors', to: '/BoardOfDirectors' },
      { label: 'Former Directors', to: '/FormerDirectors' },
      { label: 'Trust Members', to: '/TrustMembers' },
      { label: 'Sisters Who Worked Here', to: '/Sisters' },
      { label: 'Caretakers and Office Staff', to: '/CaretakersAndOfficeStaff' },
    ],
  },
  {
    label: 'Sibling Institutions',
    items: [
      { label: 'Institutions at Compound', to: '/InstitutionsAtCompount' },
      { label: "St. Ann's", to: '/StAnns' },
      { label: 'Manakkody Savio Home', to: '/ManakkodySavioHome' },
    ],
  },
  {
    label: 'Inmates',
    items: [
      { label: 'Birthdays', to: '/Birthdays' },
      { label: 'Prayer Order', to: '/PrayerOrder' },
      { label: 'Documents Needed', to: '/DocumentsNeeded' },
    ],
  },
  {
    label: 'Benefactors',
    items: [
      {
        label: "Today's Sponsors and Prayer Intentions",
        to: '/sponsorsAndPrayerIntentions',
      },
    ],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="relative z-40">
      {/* Top utility bar */}
      <div className="bg-white border-b border-gray-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between text-xs sm:text-[13px] text-gray-600">
          <div className="flex items-center space-x-4">
            <a
              href="mailto:christvillapoorhomes@gmail.com"
              className="flex items-center hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4 mr-2 text-primary stroke-[1.75]" />
              christvillapoorhomes@gmail.com
            </a>
            <span className="text-gray-300">|</span>
            <a
              href="tel:04872332017"
              className="flex items-center hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4 mr-2 text-primary stroke-[1.75]" />
              0487-2332017
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav
        className={`bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 transition-all duration-300 ${
          scrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px] sm:h-20">
            <Link to="/" onClick={closeAll} className="flex items-center shrink-0">
              <span className="text-2xl sm:text-[26px] font-bold tracking-tight">
                <span className="text-charcoal">CHRIST</span>
                <span className="text-primary">VILLA</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-2.5 xl:px-3 py-2 text-[14px] font-medium rounded-md transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-gray-700 hover:text-primary'
                  }`
                }
              >
                Home
              </NavLink>

              {navDropdowns.map((group) => {
                const isGroupActive = group.items.some(
                  (item) => location.pathname === item.to
                );
                return (
                  <div
                    key={group.label}
                    className="relative group"
                    onMouseEnter={() => setOpenDropdown(group.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === group.label ? null : group.label
                        )
                      }
                      aria-expanded={openDropdown === group.label}
                      className={`px-2.5 xl:px-3 py-2 text-[14px] font-medium inline-flex items-center gap-1 rounded-md transition-colors whitespace-nowrap ${
                        isGroupActive
                          ? 'text-primary font-semibold'
                          : 'text-gray-700 hover:text-primary'
                      }`}
                    >
                      <span>{group.label}</span>
                    </button>
                    <div
                      className={`absolute left-0 top-full pt-1.5 w-64 transition-all duration-150 ${
                        openDropdown === group.label
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                      }`}
                    >
                      <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={closeAll}
                            className={`block px-4 py-2.5 text-sm transition-colors ${
                              location.pathname === item.to
                                ? 'bg-primary-light text-primary font-medium'
                                : 'text-gray-700 hover:bg-primary-light hover:text-primary'
                            }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-2.5 xl:px-3 py-2 text-[13.5px] xl:text-[14px] font-medium rounded-md transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-gray-700 hover:text-primary'
                  }`
                }
              >
                Contact
              </NavLink>

              <Link
                to="/Donation"
                className="ml-2 bg-primary hover:bg-primary-dark text-white text-[13.5px] xl:text-[14px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 whitespace-nowrap"
              >
                Donation
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100 transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        <div
          className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ease-in-out ${
            mobileOpen ? 'max-h-[82vh] opacity-100 shadow-lg' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 py-4 space-y-1.5 overflow-y-auto max-h-[80vh]">
            <Link
              to="/"
              onClick={closeAll}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                location.pathname === '/'
                  ? 'bg-primary-light text-primary font-semibold'
                  : 'text-gray-800 hover:text-primary hover:bg-gray-50'
              }`}
            >
              Home
            </Link>

            {navDropdowns.map((group) => (
              <div key={group.label} className="border-t border-gray-100 pt-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(openDropdown === group.label ? null : group.label)
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-gray-800 hover:text-primary rounded-lg"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openDropdown === group.label ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                {openDropdown === group.label && (
                  <div className="pl-4 space-y-1 pb-2">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeAll}
                        className={`block px-3 py-2 rounded-md text-sm transition ${
                          location.pathname === item.to
                            ? 'bg-primary-light text-primary font-medium'
                            : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link
              to="/contact"
              onClick={closeAll}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium border-t border-gray-100 pt-3 ${
                location.pathname === '/contact'
                  ? 'text-primary font-semibold'
                  : 'text-gray-800 hover:text-primary'
              }`}
            >
              Contact
            </Link>

            <div className="pt-2">
              <Link
                to="/Donation"
                onClick={closeAll}
                className="block w-full text-center bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-4 py-3 rounded-lg transition"
              >
                Donation
              </Link>
            </div>

            <div className="border-t border-gray-100 pt-3 mt-2 space-y-2 text-xs text-gray-600 px-3">
              <a
                href="mailto:christvillapoorhomes@gmail.com"
                className="flex items-center gap-2 hover:text-primary"
              >
                <Mail className="w-4 h-4 text-primary" />
                christvillapoorhomes@gmail.com
              </a>
              <a
                href="tel:04872332017"
                className="flex items-center gap-2 hover:text-primary"
              >
                <Phone className="w-4 h-4 text-primary" />
                0487-2332017
              </a>
              <Link
                to="/admin/login"
                onClick={closeAll}
                className="flex items-center gap-2 pt-1 text-sm font-semibold text-primary"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
