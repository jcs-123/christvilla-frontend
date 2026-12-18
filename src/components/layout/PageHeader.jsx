import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronsRight } from 'lucide-react';

export default function PageHeader({ title, breadcrumb, description }) {
  return (
    <div className="page-header-banner w-full py-20 sm:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h1 className="text-3xl sm:text-5xl font-bold uppercase tracking-wide mb-4">
          {title}
        </h1>
        <div className="inline-flex items-center text-sm uppercase tracking-wider text-gray-200">
          <Link to="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronsRight className="w-4 h-4 mx-2 text-primary" />
          <span>{breadcrumb || title}</span>
        </div>
        {description && (
          <p className="mt-6 text-gray-100 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
