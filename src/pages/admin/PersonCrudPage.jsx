import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';

export default function PersonCrudPage({
  title,
  endpoint,
  uploadFolder,
  showDates = false,
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    designation: '',
    order_display: 1,
    from_date: '',
    to_date: '',
  });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadData = () => {
    setLoading(true);
    api
      .get(endpoint)
      .then((res) => setItems(res.data || []))
      .catch(() => toast.error(`Failed to load ${title}`))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
    resetForm();
  }, [endpoint]);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: '',
      designation: '',
      order_display: 1,
      from_date: '',
      to_date: '',
    });
    setFile(null);
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      name: item.name || '',
      designation: item.designation || '',
      order_display: item.order_display || 1,
      from_date: item.from_date || '',
      to_date: item.to_date || '',
    });
    setFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error('Name is required');

    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('designation', form.designation);
    fd.append('order_display', String(form.order_display));
    if (showDates) {
      fd.append('from_date', form.from_date);
      fd.append('to_date', form.to_date);
    }
    if (file) fd.append('image', file);

    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`${endpoint}/${editingId}`, fd);
        toast.success('Updated successfully');
      } else {
        await api.post(endpoint, fd);
        toast.success('Added successfully');
      }
      resetForm();
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this entry?')) return;
    try {
      await api.delete(`${endpoint}/${id}`);
      toast.success('Deleted successfully');
      loadData();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-charcoal">{title}</h1>
        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-charcoal bg-white border border-gray-300 px-3 py-1.5 rounded-lg"
          >
            <X className="w-4 h-4" /> Cancel Edit
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
          {editingId ? 'Edit Record' : 'Add New Entry'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Designation
            </label>
            <input
              type="text"
              value={form.designation}
              onChange={(e) => setForm({ ...form, designation: e.target.value })}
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {showDates && (
            <>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  value={form.from_date}
                  onChange={(e) => setForm({ ...form, from_date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  value={form.to_date}
                  onChange={(e) => setForm({ ...form, to_date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </>
          )}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Photo {editingId && '(leave empty to keep existing)'}
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-primary-light file:text-primary file:font-medium"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            {submitting ? 'Saving...' : editingId ? 'Update Record' : 'Add Record'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Photo</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Designation</th>
                {showDates && <th className="px-4 py-3 text-left">Tenure</th>}
                <th className="px-4 py-3 text-center">Order</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={showDates ? 7 : 6} className="p-8 text-center text-gray-400">
                    Loading...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={showDates ? 7 : 6} className="p-8 text-center text-gray-400">
                    No records found.
                  </td>
                </tr>
              ) : (
                items.map((item, idx) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500">{idx + 1}</td>
                    <td className="px-4 py-3">
                      <img
                        src={getUploadUrl(uploadFolder, item.image)}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover border"
                        onError={(e) => {
                          e.currentTarget.src = '/img/IMG_6381.JPG';
                        }}
                      />
                    </td>
                    <td className="px-4 py-3 font-medium text-charcoal">{item.name}</td>
                    <td className="px-4 py-3 text-gray-600">{item.designation || '—'}</td>
                    {showDates && (
                      <td className="px-4 py-3 text-xs text-gray-600">
                        {item.from_date || '—'} to {item.to_date || '—'}
                      </td>
                    )}
                    <td className="px-4 py-3 text-center">{item.order_display}</td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 rounded"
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
