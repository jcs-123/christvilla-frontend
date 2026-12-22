import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import ScrollReveal from '../../components/common/ScrollReveal';

const requiredDocs = [
  'Age above 60',
  'Letter from Parish Priest',
  'Aadhaar card',
  'Ration card',
  'Election ID card',
  'Passport-size photos (4)',
  'Income certificate',
  'Details of two local guardians',
];

function CampusBuildingIcon({ className = 'w-20 h-20' }) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 10V22M55 15H65"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M36 42L60 22L84 42"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="60"
        cy="38"
        r="4"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M40 42V76H80V42"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 50L40 42M102 50L80 42"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M22 49V76H40M98 49V76H80"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect
        x="27"
        y="56"
        width="7"
        height="9"
        rx="1"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <rect
        x="86"
        y="56"
        width="7"
        height="9"
        rx="1"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M55 76V60C55 57.2 57.2 55 60 55C62.8 55 65 57.2 65 60V76"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M45 76V63C45 61.3 46.3 60 48 60C49.7 60 51 61.3 51 63V76"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M69 76V63C69 61.3 70.3 60 72 60C73.7 60 75 61.3 75 63V76"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M12 76H108"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M14 76C14 71.5 17.5 68 21.5 68C23.5 68 25.2 69 26.2 70.5C27.5 69.5 29.2 70 30 71.5C31.5 71.5 33 73 33 76"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M106 76C106 71.5 102.5 68 98.5 68C96.5 68 94.8 69 93.8 70.5C92.5 69.5 90.8 70 90 71.5C88.5 71.5 87 73 87 76"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ElderlyCoupleIcon({ className = 'w-12 h-12' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="22" r="8" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M17 20C18 14 30 14 31 20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="23" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="27" cy="23" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M23.2 23H24.8" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M11 49V41C11 36.5 15.5 33 24 33C32.5 33 37 36.5 37 41V49"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 33V49M20 35L24 39L28 35"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="25" r="6.5" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="44" cy="17" r="3" stroke="currentColor" strokeWidth="2" />
      <path
        d="M35 49V43C35 38.8 38.8 35.5 44 35.5C49.2 35.5 53 38.8 53 43V49"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M39 38L49 49"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LadyIcon({ className = 'w-12 h-12' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="13" r="4.5" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="32" cy="26" r="9" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M23.5 24C25.5 19.5 38.5 19.5 40.5 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M17 50V44C17 38.5 23.5 35.5 32 35.5C40.5 35.5 47 38.5 47 44V50"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M23 39L39 50M27 37L42 47"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GirlIcon({ className = 'w-12 h-12' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="26" r="9" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M23 24C25 18 39 18 41 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22.5 24C18 24 16 28 18 32C19.5 34 21.5 33 22 30.5M41.5 24C46 24 48 28 46 32C44.5 34 42.5 33 42 30.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="29" cy="26.5" r="1" fill="currentColor" />
      <circle cx="35" cy="26.5" r="1" fill="currentColor" />
      <path
        d="M29.5 30C30.8 31.2 33.2 31.2 34.5 30"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M19 50V44C19 39 24.5 36 32 36C39.5 36 45 39 45 44V50"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M26 37C27.5 41 36.5 41 38 37"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DocumentsNeededPage() {
  return (
    <div>
      <PageHeader title="Documents Needed" breadcrumb="Inmates" />
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <ScrollReveal
              animation="fade-right"
              className="lg:col-span-6 aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg bg-gray-100"
            >
              <img
                src="/img/IMG_6381.JPG"
                alt="Christ Villa Poor Home"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
            </ScrollReveal>
            <ScrollReveal
              animation="fade-left"
              delay={120}
              className="lg:col-span-6 lg:-ml-14 mt-6 lg:mt-0 relative z-10"
            >
              <div className="bg-white p-7 sm:p-10 rounded-2xl shadow-xl border border-gray-100">
                <h6 className="text-primary text-xs font-semibold uppercase tracking-[5px] mb-2">
                  Admission Requirements
                </h6>
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">
                  Documents Needed
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-6">
                  At Christ Villa Poor Home, we require the following documents for
                  individuals applying for admission. These documents help us verify
                  identity, establish local guardianship, and ensure compliance with
                  regulations. Please ensure that all documents are submitted in full.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {requiredDocs.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-2.5 text-charcoal text-sm sm:text-base"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

const compoundInstitutions = [
  {
    title: 'Christ Villa Poor Home',
    meta: 'For the Aged • Est. 1947',
    to: '/about',
    Icon: ElderlyCoupleIcon,
  },
  {
    title: 'Mamma Margaret Home',
    meta: 'For Ladies • Est. 1955',
    to: '/mamma',
    Icon: LadyIcon,
  },
  {
    title: "St. Vincent's Orphanage",
    meta: 'For Girls • Est. 1960',
    to: '/orphanage',
    Icon: GirlIcon,
  },
];

export function InstitutionsAtCompoundPage() {
  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div className="relative rounded-2xl overflow-hidden shadow-md bg-charcoal min-h-[165px] sm:min-h-[205px] flex items-center">
          <img
            src="/img/hero-home.jpg"
            alt="Institutions at Compound"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/15" />
          <div className="relative z-10 px-6 sm:px-10 py-8 sm:py-10">
            <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight animate-hero-fade-up">
              Institutions at Compound
            </h1>
            <div className="w-14 h-[3px] bg-primary rounded-full mt-3.5 animate-hero-fade-up animate-hero-delay-1" />
          </div>
        </div>

        {/* Breadcrumb below hero */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm mt-4 animate-hero-fade-up animate-hero-delay-1"
        >
          <Link
            to="/"
            className="text-primary hover:underline font-semibold transition-colors"
          >
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-medium">Sibling Institutions</span>
        </nav>
      </div>

      {/* Intro Block & 3 Institution Cards */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 mb-10 sm:mb-12">
              <div className="w-32 h-28 sm:w-44 sm:h-36 rounded-2xl bg-[#EEF6E4] text-primary flex items-center justify-center shrink-0">
                <CampusBuildingIcon className="w-24 h-20 sm:w-28 sm:h-24" />
              </div>

              <div
                className="hidden sm:block w-px self-stretch bg-gray-200"
                aria-hidden="true"
              />

              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
                  Institutions at Compound
                </h2>
                <div className="w-12 h-[3px] bg-primary rounded-full mt-2.5 mb-4" />
                <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed max-w-3xl">
                  The Christ Villa Poor Home campus at Ramavarmapuram, Thrissur hosts
                  charitable homes dedicated to caring for the elderly, destitute
                  women, and orphan girls under the guidance of the Archdiocese of
                  Thrissur and the Carmelite Religious Congregation (CMC).
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {compoundInstitutions.map(({ title, meta, to, Icon }, idx) => (
              <ScrollReveal key={to} animation="fade-up" delay={idx * 90}>
                <Link
                  to={to}
                  className="group h-full bg-white hover:bg-[#F4FAEC] rounded-2xl border border-gray-200 shadow-sm card-animated p-5 sm:p-6 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="text-primary shrink-0">
                      <Icon className="w-12 h-12" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-[17px] font-bold text-charcoal group-hover:text-primary transition-colors truncate">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                        {meta}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function CharitableHomeIcon({ className = 'w-24 h-24' }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Heart with cross */}
      <path
        d="M48 39C48 39 33 30.2 33 20.5C33 16.2 36.4 13 40.5 13C43.5 13 46.2 14.7 48 17.2C49.8 14.7 52.5 13 55.5 13C59.6 13 63 16.2 63 20.5C63 30.2 48 39 48 39Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 20V30M43.5 24.5H52.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Central building */}
      <path
        d="M35 78V45C35 43.3 36.3 42 38 42H58C59.7 42 61 43.3 61 45V78"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Left wing */}
      <path
        d="M19 78V52C19 50.3 20.3 49 22 49H35M24 56H30V62H24V56ZM24 67H30V73H24V67Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Right wing */}
      <path
        d="M77 78V52C77 50.3 75.7 49 74 49H61M66 56H72V62H66V56ZM66 67H72V73H66V67Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Center windows and arched doorway */}
      <path
        d="M44 50V55M52 50V55"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M42 78V68C42 64.7 44.7 62 48 62C51.3 62 54 64.7 54 68V78"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      {/* Ground line */}
      <path
        d="M14 78H82"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SiblingInstitutionPage({ title, subtitle, description }) {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        {/* Top Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm mb-3 animate-hero-fade-up"
        >
          <Link
            to="/"
            className="text-gray-500 hover:text-primary transition-colors font-medium"
          >
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <Link
            to="/InstitutionsAtCompount"
            className="text-gray-500 hover:text-primary transition-colors font-medium"
          >
            Sibling Institutions
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-primary font-semibold">{title}</span>
        </nav>

        {/* Rounded Hero Banner */}
        <div className="relative rounded-2xl overflow-hidden shadow-md bg-charcoal min-h-[165px] sm:min-h-[205px] flex items-center">
          <img
            src="/img/IMG_6381.JPG"
            alt={title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
          <div className="relative z-10 px-6 sm:px-10 py-8 sm:py-10">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight animate-hero-fade-up">
              {title}
            </h1>
            <p className="text-gray-200 text-sm sm:text-base mt-1.5 font-medium animate-hero-fade-up animate-hero-delay-1">
              {subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Main Horizontal Card & Back Link */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="bg-white rounded-2xl shadow-sm card-animated border border-gray-200/80 p-2.5 sm:p-3.5 flex flex-col md:flex-row items-stretch">
              <div className="bg-[#EEF6E4] rounded-xl md:w-72 lg:w-80 py-10 px-8 flex items-center justify-center shrink-0 text-primary">
                <CharitableHomeIcon className="w-24 h-24 sm:w-28 sm:h-28" />
              </div>

              <div className="p-5 sm:p-8 lg:px-10 flex flex-col justify-center">
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
                  {title}
                </h2>
                <div className="w-12 h-[3px] bg-primary rounded-full mt-2.5 mb-4" />
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {description}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={100}>
            <div className="mt-6">
              <Link
                to="/InstitutionsAtCompount"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
                Back to Sibling Institutions
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export function StAnnsPage() {
  return (
    <SiblingInstitutionPage
      title="St. Ann's"
      subtitle="Sibling Institution"
      description="St. Ann's is one of the sibling charitable institutions associated with the Christ Villa Poor Home mission of serving the vulnerable with dignity, compassion, and care."
    />
  );
}

export function ManakkodySavioHomePage() {
  return (
    <SiblingInstitutionPage
      title="Manakkody Savio Home"
      subtitle="Sibling Institution"
      description="Manakkody Savio Home is a sibling charitable home sharing the same spirit of service, extending shelter, spiritual guidance, and support to those in need."
    />
  );
}

export function PrayerOrderPage() {
  return (
    <div>
      <PageHeader title="Prayer Order" breadcrumb="Inmates" />
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-gray-100 p-7 sm:p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary-light text-primary flex items-center justify-center mx-auto mb-5">
              <Clock className="w-8 h-8" />
            </div>
            <h6 className="text-primary text-xs font-semibold uppercase tracking-[5px] mb-2">
              Daily Spiritual Life
            </h6>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">
              Daily Prayer Order
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Every day at Christ Villa Poor Home, our inmates and sisters gather in
              prayer, Holy Mass, and the Rosary, specially remembering our benefactors,
              sponsors, and their family prayer intentions.
            </p>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
