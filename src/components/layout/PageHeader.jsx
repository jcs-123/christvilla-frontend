import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronsRight } from 'lucide-react';

export default function PageHeader({ title, breadcrumb, description }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5">
      <div className="page-header-banner w-full py-14 sm:py-20 px-6 sm:px-10 rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="w-12 h-[3px] bg-primary mx-auto rounded-full mb-4 animate-hero-fade-up" />
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide mb-4 animate-hero-fade-up">
            {title}
          </h1>
          <div className="inline-flex flex-wrap items-center justify-center text-xs sm:text-sm uppercase tracking-wider text-gray-200 animate-hero-fade-up animate-hero-delay-1">
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronsRight className="w-4 h-4 mx-2 text-primary" />
            <span>{breadcrumb || title}</span>
          </div>
          {description && (
            <p className="mt-5 text-gray-100 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto animate-hero-fade-up animate-hero-delay-2">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
