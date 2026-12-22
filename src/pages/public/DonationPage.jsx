import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Utensils, Cookie, CalendarHeart, Landmark } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import ScrollReveal from '../../components/common/ScrollReveal';

const ordinaryMeals = [
  { title: 'Breakfast', amount: 'Rs. 5,000/-', icon: Coffee },
  { title: 'Lunch', amount: 'Rs. 10,000/-', icon: Utensils },
  { title: 'Tiffin', amount: 'Rs. 2,000/-', icon: Cookie },
  { title: 'One Day Total', amount: 'Rs. 15,000/-', icon: CalendarHeart },
];

export default function DonationPage() {
  return (
    <div>
      <PageHeader
        title="Donation"
        breadcrumb="Donation"
        description="There are 175 inmates in this institution. Government grant is given for them at Rs. 525 each, while for an individual we have to spend not less than Rs. 1,500 a month. Naturally, these expenses are met with contributions from local benefactors. On this occasion, we remember with gratitude the generosity of broad-minded people and our benefactors, without whom we would be unable to care for and maintain our inmates. You can also become our benefactor."
      />
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
              Donation
            </h6>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Ordinary Meals
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ordinaryMeals.map(({ title, amount, icon: Icon }, idx) => (
              <ScrollReveal key={title} animation="fade-up" delay={idx * 90}>
                <div className="group h-full bg-white rounded-2xl shadow-sm card-animated p-8 text-center flex flex-col items-center border border-gray-100 border-b-4 border-b-transparent hover:border-b-primary">
                  <div className="w-16 h-16 rounded-full bg-primary-light text-primary flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h5 className="text-xl font-bold text-charcoal mb-2">{title}</h5>
                  <p className="text-2xl font-bold text-primary">{amount}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal animation="fade-up" delay={150}>
            <div className="mt-12 sm:mt-14 bg-white rounded-2xl shadow-md border border-gray-100 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-l-4 border-l-primary">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
                  <Landmark className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-charcoal mb-1">
                    Christ Villa Charitable Trust — Bank Details
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <strong>SB A/C No:</strong> 30935865618 &bull;{' '}
                    <strong>Bank:</strong> State Bank of India, Kerala Police Academy
                    Branch &bull; <strong>IFSC:</strong> SBIN0010566
                  </p>
                </div>
              </div>
              <Link
                to="/#sponsor-meal"
                className="w-full sm:w-auto text-center bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-sm hover:shadow transition-all shrink-0"
              >
                Book a Meal Sponsorship
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
