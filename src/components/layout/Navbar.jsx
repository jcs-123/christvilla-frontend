import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Mail,
  Phone,
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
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
      { label: 'Board Of Directors', to: '/BoardOfDirectors' },
      { label: 'Former Directors', to: '/FormerDirectors' },
      { label: 'Trust Members', to: '/TrustMembers' },
      { label: 'Sisters Who Worked Here', to: '/Sisters' },
      { label: 'Caretakers and Office Staffs', to: '/CaretakersAndOfficeStaff' },
    ],
  },
  {
    label: 'Sibling Institutions',
    items: [
      { label: 'Institutions at Compound', to: '/InstitutionsAtCompount' },
      { label: "St Ann's", to: '/StAnns' },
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
  const location = useLocation();

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="relative z-40">
      <div className="bg-white border-b border-gray-100 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <a
              href="mailto:christvillapoorhomes@gmail.com"
              className="flex items-center hover:text-primary transition"
            >
              <Mail className="w-4 h-4 mr-2 text-primary" />
              christvillapoorhomes@gmail.com
            </a>
            <span className="text-gray-300">|</span>
            <a
              href="tel:04872332017"
              className="flex items-center hover:text-primary transition"
            >
              <Phone className="w-4 h-4 mr-2 text-primary" />
              0487-2332017
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3 text-primary">
              <a href="#social" aria-label="Facebook" className="hover:text-primary-dark">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#social" aria-label="Twitter" className="hover:text-primary-dark">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#social" aria-label="LinkedIn" className="hover:text-primary-dark">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#social" aria-label="Instagram" className="hover:text-primary-dark">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#social" aria-label="YouTube" className="hover:text-primary-dark">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
            <span className="text-gray-300">|</span>
            <Link
              to="/admin/login"
              className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-primary transition"
            >
              <ShieldCheck className="w-4 h-4 mr-1 text-primary" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">
            <Link to="/" onClick={closeAll} className="flex items-center">
              <span className="text-2xl sm:text-3xl font-bold tracking-tight">
                <span className="text-charcoal">CHRIST</span>
                <span className="text-primary">VILLA</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center space-x-1">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium rounded transition ${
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
                      className={`px-3 py-2 text-sm font-medium inline-flex items-center gap-1 rounded transition ${
                        isGroupActive
                          ? 'text-primary font-semibold'
                          : 'text-gray-700 hover:text-primary'
                      }`}
                    >
                      {group.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <div
                      className={`absolute left-0 top-full pt-1 w-64 transition-all duration-150 ${
                        openDropdown === group.label
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible -translate-y-1'
                      }`}
                    >
                      <div className="bg-white rounded-md shadow-xl border border-gray-100 py-2">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={closeAll}
                            className={`block px-4 py-2.5 text-sm transition ${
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
                to="/Donation"
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium rounded transition ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-gray-700 hover:text-primary'
                  }`
                }
              >
                Donation
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium rounded transition ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-gray-700 hover:text-primary'
                  }`
                }
              >
                Contact
              </NavLink>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-2 shadow-lg max-h-[80vh] overflow-y-auto">
            <Link
              to="/"
              onClick={closeAll}
              className="block px-3 py-2 text-sm font-medium text-gray-800 hover:text-primary"
            >
              Home
            </Link>

            {navDropdowns.map((group) => (
              <div key={group.label} className="border-t border-gray-100 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(openDropdown === group.label ? null : group.label)
                  }
                  className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-800"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openDropdown === group.label ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === group.label && (
                  <div className="pl-5 space-y-1 pb-2">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeAll}
                        className="block py-1.5 text-sm text-gray-600 hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link
              to="/Donation"
              onClick={closeAll}
              className="block px-3 py-2 text-sm font-medium text-gray-800 hover:text-primary border-t border-gray-100 pt-3"
            >
              Donation
            </Link>
            <Link
              to="/contact"
              onClick={closeAll}
              className="block px-3 py-2 text-sm font-medium text-gray-800 hover:text-primary"
            >
              Contact
            </Link>
            <Link
              to="/admin/login"
              onClick={closeAll}
              className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-primary border-t border-gray-100 pt-3"
            >
              <ShieldCheck className="w-4 h-4" />
              Admin Portal
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
