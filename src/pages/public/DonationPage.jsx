import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Utensils, Cookie, CalendarHeart, Landmark } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';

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
        description="There are 175 inmates in this institute. Government grant is given for them at Rs. 525 each. For an individual we have to spend not less than Rs. 1500 a month. Naturally these expenses are met with the contributions from local benefactors too. On this occasion, we remember with gratitude the generosity of the broadminded people and our benefactors without which we are unable to manage and maintain our inmates. You can also be our benefactor."
      />
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
              Donation
            </h6>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Ordinary Meals
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ordinaryMeals.map(({ title, amount, icon: Icon }) => (
              <div
                key={title}
                className="bg-white rounded-lg shadow-sm hover:shadow-xl transition p-8 text-center flex flex-col items-center border-b-4 border-transparent hover:border-primary"
              >
                <div className="w-16 h-16 rounded-full bg-primary-light text-primary flex items-center justify-center mb-5">
                  <Icon className="w-8 h-8" />
                </div>
                <h5 className="text-xl font-bold text-charcoal mb-2">{title}</h5>
                <p className="text-2xl font-bold text-primary">{amount}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-white rounded-xl shadow-md p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 border-l-4 border-primary">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                <Landmark className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-charcoal mb-1">
                  Christ Villa Charitable Trust — Bank Details
                </h4>
                <p className="text-sm text-gray-600">
                  <strong>SB A/C No:</strong> 30935865618 &bull;{' '}
                  <strong>Bank:</strong> State Bank of India, Kerala Police Academy
                  Branch &bull; <strong>IFSC:</strong> SBIN0010566
                </p>
              </div>
            </div>
            <Link
              to="/"
              className="bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-6 py-3 rounded transition shrink-0"
            >
              Book a Meal Sponsorship
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
