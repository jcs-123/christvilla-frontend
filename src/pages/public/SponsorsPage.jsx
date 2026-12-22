import React, { useEffect, useState } from 'react';
import api, { getUploadUrl } from '../../api/axios';
import PageHeader from '../../components/layout/PageHeader';
import ScrollReveal from '../../components/common/ScrollReveal';

export default function SponsorsPage() {
  const [sponsors, setSponsors] = useState([]);
  const [today, setToday] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/public/sponsors-today')
      .then((res) => {
        setSponsors(res.data.sponsors || []);
        setToday(res.data.date || '');
      })
      .catch(() => setSponsors([]))
      .finally(() => setLoading(false));
  }, []);

  const getNamesForMeal = (mealKey) => {
    const list = sponsors
      .filter((s) => s.sponsoring_time === mealKey || s.sponsoring_time === 'fullDay')
      .map((s) => s.name);
    return list.length > 0 ? list.join(', ') : 'N/A';
  };

  const allNames = sponsors.map((s) => s.name).filter(Boolean);
  const prayerIntentions = [
    ...new Set(
      sponsors
        .map((s) => (s.prayer_intention || '').trim())
        .filter((p) => p && p !== '0000-00-00')
    ),
  ];

  return (
    <div>
      <PageHeader
        title="Today's Sponsors & Prayer Intentions"
        breadcrumb="Benefactors"
      />
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="mb-6">
                  <h6 className="text-primary text-xs font-semibold uppercase tracking-[4px] mb-1">
                    {today || new Date().toISOString().split('T')[0]}
                  </h6>
                  <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
                    Our Sponsors
                  </h2>
                </div>

                {loading ? (
                  <div className="space-y-3 animate-pulse">
                    <div className="h-12 bg-gray-100 rounded-lg" />
                    <div className="h-12 bg-gray-100 rounded-lg" />
                    <div className="h-12 bg-gray-100 rounded-lg" />
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto border border-gray-200 rounded-xl mb-6">
                      <table className="w-full text-sm">
                        <tbody className="divide-y divide-gray-200">
                          <tr className="hover:bg-primary-light/40 transition-colors">
                            <td className="px-4 sm:px-5 py-4 font-semibold text-charcoal w-1/3 bg-gray-50">
                              Breakfast
                            </td>
                            <td className="px-4 sm:px-5 py-4 text-gray-700">
                              {getNamesForMeal('BreakFast')}
                            </td>
                          </tr>
                          <tr className="hover:bg-primary-light/40 transition-colors">
                            <td className="px-4 sm:px-5 py-4 font-semibold text-charcoal bg-gray-50">
                              Lunch
                            </td>
                            <td className="px-4 sm:px-5 py-4 text-gray-700">
                              {getNamesForMeal('Lunch')}
                            </td>
                          </tr>
                          <tr className="hover:bg-primary-light/40 transition-colors">
                            <td className="px-4 sm:px-5 py-4 font-semibold text-charcoal bg-gray-50">
                              Tiffin
                            </td>
                            <td className="px-4 sm:px-5 py-4 text-gray-700">
                              {getNamesForMeal('Tiffin')}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {allNames.length > 0 ? (
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed bg-primary-light p-4 rounded-xl border-l-4 border-primary">
                        Thank you <strong>{allNames.join(', ')}</strong>
                        {prayerIntentions.length > 0
                          ? ` for remembering us on your ${prayerIntentions.join(', ')}.`
                          : ' for remembering us.'}
                      </p>
                    ) : (
                      <p className="text-gray-500 text-sm italic">
                        No sponsors listed for today yet. You can become a benefactor by
                        booking a meal on our Home page.
                      </p>
                    )}
                  </>
                )}
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3] bg-gray-100">
                  <img
                    src={getUploadUrl('images', 'IMG_6386.JPG')}
                    alt="Christ Villa Poor Home"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.src = '/img/IMG_6386.JPG';
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200 font-malayalam">
              <blockquote className="text-lg sm:text-xl text-charcoal text-center leading-relaxed">
                &ldquo;ദരിദ്രരോടു ദയ കാണിക്കുന്നവൻ കർത്താവിനാണ് കടം കൊടുക്കുന്നത് ;
                അവിടുന്ന് ആ കടം വീട്ടും.&rdquo;
              </blockquote>
              <p className="text-right text-primary font-semibold mt-3">
                — സുഭാഷിതങ്ങൾ 19 : 17
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
