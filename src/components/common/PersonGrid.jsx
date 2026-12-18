import React from 'react';
import { getUploadUrl } from '../../api/axios';
import { User } from 'lucide-react';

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
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          {subtitle && (
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
              {subtitle}
            </h6>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold text-charcoal uppercase">
            {title}
          </h1>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-lg overflow-hidden shadow-sm animate-pulse"
              >
                <div className="h-64 bg-gray-200" />
                <div className="p-5 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto" />
                  <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center max-w-lg mx-auto">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">{emptyMessage}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item) => {
              const imgFile = item[imageField];
              return (
                <div
                  key={item._id}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col group"
                >
                  <div className="relative h-64 overflow-hidden bg-gray-100">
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
                  <div className="p-5 text-center flex-1 flex flex-col justify-center">
                    <h5 className="text-lg font-semibold text-charcoal line-clamp-2">
                      {item.name}
                    </h5>
                    {item.designation && (
                      <p className="text-sm text-gray-500 mt-1">{item.designation}</p>
                    )}
                    {showDates && (item.from_date || item.to_date) && (
                      <p className="text-xs text-primary font-medium mt-2">
                        {item.from_date || '—'} to {item.to_date || 'Present'}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
