import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';
import ScrollReveal from '../../components/common/ScrollReveal';

export default function PhotoGalleryPage() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/public/gallery/${id}`)
      .then((res) => {
        setAlbum(res.data.album);
        setPhotos(res.data.photos || []);
      })
      .catch(() => {
        setAlbum(null);
        setPhotos([]);
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (lightboxIndex === null || photos.length === 0) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft')
        setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
      if (e.key === 'ArrowRight')
        setLightboxIndex((prev) => (prev + 1) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, photos.length]);

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>

        <ScrollReveal animation="fade-up" className="text-center mb-12">
          <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
            Gallery
          </h6>
          <h1 className="text-2xl sm:text-4xl font-bold text-charcoal">
            {album?.event_name || 'PHOTO GALLERY'}
          </h1>
          {album?.event_date && (
            <p className="text-sm text-gray-500 mt-2 inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary" />
              {album.event_date}
            </p>
          )}
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-64 bg-gray-200 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center text-gray-500">
            No photos uploaded in this event album yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, idx) => (
              <ScrollReveal
                key={photo._id}
                animation="fade-up"
                delay={(idx % 3) * 80}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-full group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md border border-gray-100 card-animated bg-white focus:outline-none"
                >
                  <img
                    src={getUploadUrl('gallery', photo.event_images)}
                    alt={`Event photo ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {lightboxIndex !== null && photos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + photos.length) % photos.length
                  );
                }}
                className="absolute left-3 sm:left-8 text-white hover:text-primary p-2 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-9 h-9" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % photos.length);
                }}
                className="absolute right-3 sm:right-8 text-white hover:text-primary p-2 transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-9 h-9" />
              </button>
            </>
          )}

          <img
            src={getUploadUrl('gallery', photos[lightboxIndex].event_images)}
            alt="Full view"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
