import React from 'react';
import { CheckCircle2, Building2, Clock } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';

const requiredDocs = [
  'Age above 60',
  'Letter from parish priest',
  'Aadhaar card',
  'Ration card',
  'Election ID card',
  'Passport-size photos (4)',
  'Income certificate',
  'Details of two local guardians',
];

export function DocumentsNeededPage() {
  return (
    <div>
      <PageHeader title="Documents Needed" breadcrumb="Inmates" />
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 h-[380px] sm:h-[460px] rounded-lg overflow-hidden shadow-lg">
              <img
                src="/img/IMG_6381.JPG"
                alt="Christ Villa Poor Home"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:-ml-14 mt-6 lg:mt-0 relative z-10">
              <div className="bg-white p-8 sm:p-10 rounded-lg shadow-xl">
                <h6 className="text-primary text-xs font-semibold uppercase tracking-[5px] mb-2">
                  Admission Requirements
                </h6>
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">
                  Documents Needed
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-6">
                  At Christvilla Poor Home, we require the following documents for
                  individuals applying to be an inmate. These documents help us verify
                  identity, establish local guardianship, and ensure compliance with
                  regulations. Please ensure that all documents are submitted in full.
                </p>
                <ul className="space-y-3">
                  {requiredDocs.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-3 text-charcoal text-sm sm:text-base"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SiblingInstitutionPage({ title, subtitle, description }) {
  return (
    <div>
      <PageHeader title={title} breadcrumb="Sibling Institutions" />
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 sm:p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-light text-primary flex items-center justify-center mx-auto mb-5">
            <Building2 className="w-8 h-8" />
          </div>
          <h6 className="text-primary text-xs font-semibold uppercase tracking-[5px] mb-2">
            {subtitle}
          </h6>
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">{title}</h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </div>
      </section>
    </div>
  );
}

export function InstitutionsAtCompoundPage() {
  return (
    <SiblingInstitutionPage
      title="Institutions at Compound"
      subtitle="Christ Villa Campus"
      description="Christ Villa Poor Home campus at Ramavarmapuram, Thrissur hosts charitable homes dedicated to caring for the elderly, destitute women, and orphan girls under the guidance of the Archdiocese of Thrissur and the Carmelite Religious Congregation (CMC)."
    />
  );
}

export function StAnnsPage() {
  return (
    <SiblingInstitutionPage
      title="St Ann's"
      subtitle="Sibling Institution"
      description="St Ann's is one of the sibling charitable institutions associated with the Christ Villa Poor Home mission of serving the vulnerable with dignity, compassion, and care."
    />
  );
}

export function ManakkodySavioHomePage() {
  return (
    <SiblingInstitutionPage
      title="Manakkody Savio Home"
      subtitle="Sibling Institution"
      description="Manakkody Savio Home is a sibling charitable home under the same spirit of service, extending shelter, spiritual guidance, and support to those in need."
    />
  );
}

export function PrayerOrderPage() {
  return (
    <div>
      <PageHeader title="Prayer Order" breadcrumb="Inmates" />
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 sm:p-12 text-center">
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
      </section>
    </div>
  );
}
