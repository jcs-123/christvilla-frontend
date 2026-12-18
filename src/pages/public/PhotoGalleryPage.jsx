import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';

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

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>

        <div className="text-center mb-12">
          <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
            Gallery
          </h6>
          <h1 className="text-3xl sm:text-4xl font-bold text-charcoal">
            {album?.event_name || 'PHOTO GALLERY'}
          </h1>
          {album?.event_date && (
            <p className="text-sm text-gray-500 mt-2 inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary" />
              {album.event_date}
            </p>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-lg" />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center text-gray-500">
            No photos uploaded in this event album yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, idx) => (
              <button
                key={photo._id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg shadow-md bg-white focus:outline-none"
              >
                <img
                  src={getUploadUrl('gallery', photo.event_images)}
                  alt={`Event photo ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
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
            className="absolute top-6 right-6 text-white hover:text-primary"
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
                  setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length);
                }}
                className="absolute left-4 sm:left-8 text-white hover:text-primary p-2"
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
                className="absolute right-4 sm:right-8 text-white hover:text-primary p-2"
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
            className="max-h-[85vh] max-w-[90vw] object-contain rounded shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
