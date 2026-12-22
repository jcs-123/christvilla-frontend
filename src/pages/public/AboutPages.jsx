import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, HandHeart, Home } from 'lucide-react';
import ScrollReveal from '../../components/common/ScrollReveal';

function InstitutionTemplate({
  breadcrumb = 'Origin',
  title,
  audience,
  established,
  paragraphs = [],
  admissionText,
  AdmissionIcon = Home,
  image = '/img/IMG_6381.JPG',
}) {
  return (
    <div className="bg-white">
      {/* Breadcrumb & Rounded Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm mb-3 animate-hero-fade-up"
        >
          <Link
            to="/"
            className="text-gray-500 hover:text-primary transition-colors font-medium"
          >
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-primary font-semibold">{breadcrumb}</span>
        </nav>

        <div className="relative rounded-2xl overflow-hidden shadow-md bg-charcoal min-h-[155px] sm:min-h-[195px] flex items-center">
          <img
            src={image}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
          <div className="relative z-10 px-6 sm:px-10 py-8 sm:py-10">
            <div className="w-10 h-[3px] bg-primary rounded-full mb-3 animate-hero-fade-up" />
            <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight animate-hero-fade-up">
              {title}
            </h1>
            <p className="text-gray-200 text-sm sm:text-base mt-1.5 font-medium animate-hero-fade-up animate-hero-delay-1">
              {audience} &bull; {established}
            </p>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content & Admission Callout */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
            <ScrollReveal
              animation="fade-right"
              className="lg:col-span-6 aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-md bg-gray-100"
            >
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
            </ScrollReveal>

            <ScrollReveal
              animation="fade-left"
              delay={100}
              className="lg:col-span-6"
            >
              <div className="w-10 h-[3px] bg-primary rounded-full mb-3" />
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
                {title}
              </h2>
              <p className="text-gray-500 text-base sm:text-lg font-medium mt-1">
                {audience}
              </p>
              <p className="text-primary text-sm sm:text-base font-bold mt-0.5 mb-5">
                {established}
              </p>

              <div className="space-y-3.5 text-gray-600 text-sm sm:text-[15px] leading-relaxed">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal animation="fade-up" delay={100}>
            <div className="rounded-2xl bg-[#EEF6E4] border border-green-200/60 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-7 shadow-sm">
              <div className="flex items-center justify-center shrink-0 text-primary">
                <AdmissionIcon className="w-12 h-12 sm:w-14 sm:h-14 stroke-[1.6]" />
              </div>
              <div
                className="hidden sm:block w-px self-stretch bg-primary/20"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-xl font-bold text-charcoal mb-1.5">
                  Admission
                </h3>
                <p className="text-gray-700 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
                  {admissionText}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  return (
    <InstitutionTemplate
      title="Christ Villa Poor Home"
      audience="For the Aged"
      established="Est. 1947"
      AdmissionIcon={Home}
      paragraphs={[
        'In 1947, we began with 10 elderly residents. Till now, we have given shelter to more than 1,500 people. Modern consumeristic lifestyles sometimes leave elderly parents abandoned, and they find a caring refuge at Christ Villa Poor Home.',
        'Recognized by government officials, we receive a government grant, and the maximum number of inmates is limited to one hundred. Rev. Sisters serve as animators to look after the aged men and women. With the help of other staff, we conduct meditation, counselling classes, recreation programmes, and exercises for the residents.',
        'Healthy elderly men cooperate in the flower-plant nursery and small-scale farming, while elderly women assist with kitchen duties, gardening, and cleaning. On the second Sunday of every month, the elderly men gather in the presence of the Director and present cultural activities, and on the third Sunday, the elderly women do the same.',
      ]}
      admissionText={`Disregarding caste and creed distinctions, we welcome all aged citizens above 55. We require:\n1. Medical certificate from an approved medical practitioner.\n2. Letter of introduction from a Panchayat member or Parish Priest.`}
    />
  );
}

export function MammaPage() {
  return (
    <InstitutionTemplate
      title="Mamma Margaret Home"
      audience="For Ladies"
      established="Est. 1955"
      AdmissionIcon={HandHeart}
      paragraphs={[
        'Women between the ages of 21 and 55 are given admission. They participate in household activities such as cultivation, poultry, and vegetable gardening according to their capacity.',
        'When they are of marriageable age, the Director and Rev. Sisters help entrust them to suitable life partners and bless their marriage. So far, 49 women have entered into married life, and we are happy to know that they lead peaceful family lives.',
        'With government recognition, we can accommodate 25 ladies at a time. On the third Sunday of every month, they gather in the presence of the Director to perform cultural activities.',
      ]}
      admissionText="We grant admission to poor, vulnerable, and helpless ladies between 21 and 55 years of age. For admission, we require a certificate from a registered medical practitioner and a letter of introduction from a Panchayat member or Parish Priest."
    />
  );
}

export function OrphanagePage() {
  return (
    <InstitutionTemplate
      title="St. Vincent's Orphanage"
      audience="For Girls"
      established="Est. 1960"
      AdmissionIcon={GraduationCap}
      paragraphs={[
        'It was in 1960 that we began the orphanage for girl children between the ages of 5 and 21. We provide shelter to orphans as well as girls from underprivileged families. We receive a government grant for 75 children. So far, 750 children have grown up and passed out from this institution, and we are grateful to see them doing well in their respective walks of life.',
        'The children are guided by Rev. Sisters and receive tuition classes, meditation, counselling, and mental and physical recreation facilities.',
        'On the first Sunday of every month, a meeting is conducted, presided over by a girl selected from among themselves, featuring various cultural programmes and evaluations to nurture their talents.',
      ]}
      admissionText="We welcome orphan girls and girls from financially distressed families between 5 and 21 years of age. A certificate of destitution from the Village Officer and a letter of introduction from a Panchayat member or Parish Priest must be produced at the time of admission."
    />
  );
}
