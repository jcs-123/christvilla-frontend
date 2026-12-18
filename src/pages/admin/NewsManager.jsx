import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';

export default function NewsManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    heading: '',
    description: '',
    date: '',
    order_display: 1,
  });
  const [file, setFile] = useState(null);

  const loadData = () => {
    setLoading(true);
    api
      .get('/admin/news')
      .then((res) => setItems(res.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const reset = () => {
    setEditingId(null);
    setForm({ heading: '', description: '', date: '', order_display: 1 });
    setFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('heading', form.heading);
    fd.append('description', form.description);
    fd.append('date', form.date);
    fd.append('order_display', String(form.order_display));
    if (file) fd.append('image', file);

    try {
      if (editingId) {
        await api.put(`/admin/news/${editingId}`, fd);
        toast.success('News updated');
      } else {
        await api.post('/admin/news', fd);
        toast.success('News added');
      }
      reset();
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this news event?')) return;
    await api.delete(`/admin/news/${id}`);
    toast.success('Deleted');
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-charcoal">News &amp; Events</h1>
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
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Heading *
            </label>
            <input
              type="text"
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Date *
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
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
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Description *
          </label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-sm file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-primary-light file:text-primary"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update News' : 'Add News'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Heading</th>
                <th className="px-4 py-3 text-left">Description</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-center">Order</th>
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
                items.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <img
                        src={getUploadUrl('newsimages', item.image)}
                        alt={item.heading}
                        className="w-14 h-12 object-cover rounded border"
                      />
                    </td>
                    <td className="px-4 py-3 font-medium text-charcoal">
                      {item.heading}
                    </td>
                    <td className="px-4 py-3 text-gray-600 max-w-md truncate">
                      {item.description}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{item.date}</td>
                    <td className="px-4 py-3 text-center">{item.order_display}</td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item._id);
                          setForm({
                            heading: item.heading,
                            description: item.description,
                            date: item.date,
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
    </div>
  );
}
