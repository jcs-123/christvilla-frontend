import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Images, Upload, X } from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';

export default function GalleryManager() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    event_name: '',
    event_date: '',
    order_display: 1,
  });
  const [thumbFile, setThumbFile] = useState(null);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [multiFiles, setMultiFiles] = useState([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const loadAlbums = () => {
    setLoading(true);
    api
      .get('/admin/gallery/albums')
      .then((res) => setAlbums(res.data || []))
      .catch(() => toast.error('Failed to load gallery albums'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAlbums();
  }, []);

  const loadAlbumPhotos = async (album) => {
    setSelectedAlbum(album);
    try {
      const res = await api.get(`/admin/gallery/albums/${album._id}/photos`);
      setPhotos(res.data || []);
    } catch {
      toast.error('Failed to load album photos');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ event_name: '', event_date: '', order_display: 1 });
    setThumbFile(null);
  };

  const handleAlbumSubmit = async (e) => {
    e.preventDefault();
    if (!editingId && !thumbFile) return toast.error('Thumbnail image is required');
    const fd = new FormData();
    fd.append('event_name', form.event_name);
    fd.append('event_date', form.event_date);
    fd.append('order_display', String(form.order_display));
    if (thumbFile) fd.append('image', thumbFile);

    try {
      if (editingId) {
        await api.put(`/admin/gallery/albums/${editingId}`, fd);
        toast.success('Album updated');
      } else {
        await api.post('/admin/gallery/albums', fd);
        toast.success('Album created');
      }
      resetForm();
      loadAlbums();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save album');
    }
  };

  const handleDeleteAlbum = async (id) => {
    if (!window.confirm('Delete this album and all its gallery photos?')) return;
    await api.delete(`/admin/gallery/albums/${id}`);
    toast.success('Album deleted');
    if (selectedAlbum?._id === id) {
      setSelectedAlbum(null);
      setPhotos([]);
    }
    loadAlbums();
  };

  const handleUploadPhotos = async (e) => {
    e.preventDefault();
    if (!selectedAlbum) return;
    if (!multiFiles || multiFiles.length === 0) {
      return toast.error('Select one or more photos to upload');
    }
    const fd = new FormData();
    Array.from(multiFiles).forEach((f) => fd.append('files', f));

    setUploadingPhotos(true);
    try {
      await api.post(`/admin/gallery/albums/${selectedAlbum._id}/photos`, fd);
      toast.success('Photos uploaded!');
      setMultiFiles([]);
      loadAlbumPhotos(selectedAlbum);
      loadAlbums();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handleDeletePhoto = async (photoId) => {
    await api.delete(`/admin/gallery/photos/${photoId}`);
    toast.success('Photo removed');
    if (selectedAlbum) loadAlbumPhotos(selectedAlbum);
    loadAlbums();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-charcoal">Photo Gallery</h1>
        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1 text-sm border px-3 py-1.5 rounded-lg bg-white"
          >
            <X className="w-4 h-4" /> Cancel Edit
          </button>
        )}
      </div>

      <form
        onSubmit={handleAlbumSubmit}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
          {editingId ? 'Edit Event Album' : 'Create Event Album (Thumbnail)'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Event Name *
            </label>
            <input
              type="text"
              value={form.event_name}
              onChange={(e) => setForm({ ...form, event_name: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Event Date *
            </label>
            <input
              type="date"
              value={form.event_date}
              onChange={(e) => setForm({ ...form, event_date: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Display Order
            </label>
            <input
              type="number"
              value={form.order_display}
              onChange={(e) => setForm({ ...form, order_display: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Thumbnail Image {editingId ? '(optional)' : '*'}
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbFile(e.target.files?.[0] || null)}
              className="text-sm file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-primary-light file:text-primary"
            />
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update Album' : 'Create Album'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Thumbnail</th>
                <th className="px-4 py-3 text-left">Event Name</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-center">Order</th>
                <th className="px-4 py-3 text-center">Photos</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400">
                    Loading...
                  </td>
                </tr>
              ) : (
                albums.map((a) => (
                  <tr
                    key={a._id}
                    className={`hover:bg-gray-50 ${
                      selectedAlbum?._id === a._id ? 'bg-primary-light/40' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <img
                        src={getUploadUrl('thumbnail', a.thumbnail_image_file)}
                        alt={a.event_name}
                        className="w-16 h-12 object-cover rounded border"
                      />
                    </td>
                    <td className="px-4 py-3 font-medium text-charcoal">
                      {a.event_name}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{a.event_date}</td>
                    <td className="px-4 py-3 text-center">{a.order_display}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-primary-light text-primary">
                        {a.photoCount || 0}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => loadAlbumPhotos(a)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 rounded font-medium"
                      >
                        <Images className="w-3.5 h-3.5" /> Manage Photos
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(a._id);
                          setForm({
                            event_name: a.event_name,
                            event_date: a.event_date,
                            order_display: a.order_display,
                          });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-emerald-50 text-emerald-700 rounded"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteAlbum(a._id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-red-50 text-red-600 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedAlbum && (
        <div className="bg-white rounded-xl shadow-sm border border-primary/40 p-6 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="text-lg font-bold text-charcoal">
                Photos in: {selectedAlbum.event_name}
              </h3>
              <p className="text-xs text-gray-500">
                Upload multiple photos at once or remove individual photos
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedAlbum(null)}
              className="text-sm text-gray-500 hover:text-charcoal"
            >
              Close
            </button>
          </div>

          <form
            onSubmit={handleUploadPhotos}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300"
          >
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setMultiFiles(e.target.files)}
              className="text-sm flex-1"
            />
            <button
              type="submit"
              disabled={uploadingPhotos}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-4 py-2 rounded-lg"
            >
              <Upload className="w-4 h-4" />
              {uploadingPhotos ? 'Uploading...' : 'Upload Selected Photos'}
            </button>
          </form>

          {photos.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">
              No gallery photos in this album yet.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {photos.map((p) => (
                <div
                  key={p._id}
                  className="relative group rounded-lg overflow-hidden border bg-gray-100 aspect-square"
                >
                  <img
                    src={getUploadUrl('gallery', p.event_images)}
                    alt="Gallery"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeletePhoto(p._id)}
                    className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full opacity-90 hover:opacity-100 shadow"
                    title="Delete photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
