import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';

export default function SliderManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ image_name: '', order_display: 1 });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadData = () => {
    setLoading(true);
    api
      .get('/admin/sliders')
      .then((res) => setItems(res.data || []))
      .catch(() => toast.error('Failed to load sliders'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const reset = () => {
    setEditingId(null);
    setForm({ image_name: '', order_display: 1 });
    setFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingId && !file) return toast.error('Please select a slider image');
    const fd = new FormData();
    fd.append('image_name', form.image_name);
    fd.append('order_display', String(form.order_display));
    if (file) fd.append('image', file);

    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/admin/sliders/${editingId}`, fd);
        toast.success('Slider updated');
      } else {
        await api.post('/admin/sliders', fd);
        toast.success('Slider added');
      }
      reset();
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this slider image?')) return;
    await api.delete(`/admin/sliders/${id}`);
    toast.success('Deleted');
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-charcoal">Slider Images</h1>
        {editingId && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-sm border px-3 py-1.5 rounded-lg bg-white"
          >
            <X className="w-4 h-4" /> Cancel Edit
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Caption / Title *
          </label>
          <input
            type="text"
            value={form.image_name}
            onChange={(e) => setForm({ ...form, image_name: e.target.value })}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Display Order *
          </label>
          <input
            type="number"
            value={form.order_display}
            onChange={(e) => setForm({ ...form, order_display: e.target.value })}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Image {editingId ? '(optional)' : '*'}
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full text-sm file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-primary-light file:text-primary"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-2.5 px-4 rounded-lg inline-flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {editingId ? 'Update Slider' : 'Add Slider'}
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Preview</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-center">Order</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : (
              items.map((item, idx) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{idx + 1}</td>
                  <td className="px-4 py-3">
                    <img
                      src={getUploadUrl('images', item.image)}
                      alt={item.image_name}
                      className="w-24 h-14 object-cover rounded border"
                    />
                  </td>
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {item.image_name}
                  </td>
                  <td className="px-4 py-3 text-center">{item.order_display}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(item._id);
                        setForm({
                          image_name: item.image_name,
                          order_display: item.order_display,
                        });
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-emerald-50 text-emerald-700 rounded"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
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
  );
}
