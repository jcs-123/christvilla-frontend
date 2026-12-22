import React from 'react';
import { getUploadUrl } from '../../api/axios';
import { User } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function PersonGrid({
  subtitle,
  title,
  items,
  loading,
  folder,
  imageField = 'image',
  showDates = false,
  emptyMessage = 'No records available at the moment.',
}) {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal animation="fade-up" className="text-center mb-10 sm:mb-12">
          {subtitle && (
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-2">
              {subtitle}
            </h6>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
            {title}
          </h1>
          <div className="w-16 h-1 bg-primary mx-auto mt-3.5 rounded-full" />
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-3 border border-gray-200/80 shadow-sm animate-pulse"
              >
                <div className="aspect-[4/3] bg-gray-200 rounded-xl" />
                <div className="pt-4 pb-3 space-y-2.5">
                  <div className="w-8 h-1 bg-gray-200 rounded-full mx-auto" />
                  <div className="h-5 bg-gray-200 rounded w-3/5 mx-auto" />
                  <div className="h-3.5 bg-gray-200 rounded w-2/5 mx-auto" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <ScrollReveal animation="fade-up">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-10 sm:p-12 text-center max-w-lg mx-auto">
              <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm sm:text-base">{emptyMessage}</p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {items.map((item, idx) => {
              const imgFile = item[imageField];
              return (
                <ScrollReveal
                  key={item._id}
                  animation="fade-up"
                  delay={(idx % 3) * 90}
                >
                  <div className="h-full bg-white rounded-2xl p-2.5 sm:p-3 border border-gray-200/80 shadow-sm card-animated flex flex-col group">
                    <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-gray-100">
                      {imgFile ? (
                        <img
                          src={getUploadUrl(folder, imgFile)}
                          alt={item.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src = '/img/IMG_6381.JPG';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-primary-light text-primary">
                          <User className="w-16 h-16 opacity-40" />
                        </div>
                      )}
                    </div>

                    <div className="px-3 pt-3.5 pb-2.5 text-center flex-1 flex flex-col justify-center">
                      <div className="w-8 h-1 bg-primary rounded-full mx-auto mb-2.5 transition-all duration-300 group-hover:w-12" />
                      <h5 className="text-lg sm:text-[19px] font-bold text-charcoal leading-snug line-clamp-2">
                        {item.name}
                      </h5>

                      {item.designation && (
                        <div className="mt-1.5 flex items-center justify-center gap-3 px-2">
                          <span className="h-px flex-1 max-w-[44px] bg-primary/50" />
                          <span className="text-sm font-semibold text-primary">
                            {item.designation}
                          </span>
                          <span className="h-px flex-1 max-w-[44px] bg-primary/50" />
                        </div>
                      )}

                      {showDates && (item.from_date || item.to_date) && (
                        <p className="text-xs text-gray-500 font-medium mt-2">
                          {item.from_date || '—'} to {item.to_date || 'Present'}
                        </p>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
