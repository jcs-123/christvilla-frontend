import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, AlertCircle } from 'lucide-react';
import api from '../../api/axios';

const initialForm = {
  name: '',
  parish: '',
  sponsoring_date: '',
  sponsoring_time: '',
  preffered_date: '',
  prayer_intention: '',
  address: '',
};

const mealLabels = {
  BreakFast: 'Break Fast',
  Lunch: 'Lunch',
  Tiffin: 'Tiffin',
  fullDay: 'Full Day',
};

export default function BenefactorsManager() {
  const [items, setItems] = useState([]);
  const [unavailableDates, setUnavailableDates] = useState([]);
  const [availableTimes, setAvailableTimes] = useState([
    'BreakFast',
    'Lunch',
    'Tiffin',
    'fullDay',
  ]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const loadData = async () => {
    setLoading(true);
    try {
      const [listRes, unavailRes] = await Promise.all([
        api.get('/admin/benefactors'),
        api.get('/admin/benefactors/unavailable-dates'),
      ]);
      setItems(listRes.data || []);
      setUnavailableDates(unavailRes.data || []);
    } catch {
      toast.error('Failed to load benefactors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const fetchAvailableTimes = async (date, excludeId = null) => {
    if (!date) {
      setAvailableTimes(['BreakFast', 'Lunch', 'Tiffin', 'fullDay']);
      return;
    }
    try {
      const params = new URLSearchParams({ date });
      if (excludeId) params.set('excludeId', excludeId);
      const res = await api.get(`/admin/benefactors/available-times?${params}`);
      setAvailableTimes(res.data.availableTimes || []);
    } catch {
      setAvailableTimes(['BreakFast', 'Lunch', 'Tiffin', 'fullDay']);
    }
  };

  const handleDateChange = (date) => {
    setForm((prev) => ({ ...prev, sponsoring_date: date, sponsoring_time: '' }));
    fetchAvailableTimes(date, editingId);
  };

  const reset = () => {
    setEditingId(null);
    setForm(initialForm);
    setAvailableTimes(['BreakFast', 'Lunch', 'Tiffin', 'fullDay']);
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      name: item.name || '',
      parish: item.parish || '',
      sponsoring_date: item.sponsoring_date || '',
      sponsoring_time: item.sponsoring_time || '',
      preffered_date: item.preffered_date || '',
      prayer_intention: item.prayer_intention || '',
      address: item.address || '',
    });
    fetchAvailableTimes(item.sponsoring_date, item._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.sponsoring_date || !form.sponsoring_time) {
      return toast.error('Name, sponsoring date, and sponsoring time are required');
    }
    if (!editingId && unavailableDates.includes(form.sponsoring_date)) {
      return toast.error(
        'This date is already fully booked. Please choose another sponsoring date.'
      );
    }
    try {
      if (editingId) {
        await api.put(`/admin/benefactors/${editingId}`, form);
        toast.success('Benefactor updated');
      } else {
        await api.post('/admin/benefactors', form);
        toast.success('Benefactor added');
      }
      reset();
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this benefactor record?')) return;
    await api.delete(`/admin/benefactors/${id}`);
    toast.success('Deleted');
    loadData();
  };

  const isSelectedDateFull =
    !editingId &&
    form.sponsoring_date &&
    unavailableDates.includes(form.sponsoring_date);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-charcoal">Benefactors</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Manage meal sponsorships &amp; prayer intentions (displayed live on
            Today&apos;s Sponsors page).
          </p>
        </div>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              Parish
            </label>
            <input
              type="text"
              value={form.parish}
              onChange={(e) => setForm({ ...form, parish: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Sponsoring Date *
            </label>
            <input
              type="date"
              value={form.sponsoring_date}
              onChange={(e) => handleDateChange(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            {isSelectedDateFull && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Date fully booked!
              </p>
            )}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Sponsoring Time *
            </label>
            <select
              value={form.sponsoring_time}
              onChange={(e) =>
                setForm({ ...form, sponsoring_time: e.target.value })
              }
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
            >
              <option value="" disabled>
                {availableTimes.length === 0
                  ? 'No slots available'
                  : 'Select meal slot...'}
              </option>
              {availableTimes.map((slot) => (
                <option key={slot} value={slot}>
                  {mealLabels[slot] || slot}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Preferred Display Date (optional)
            </label>
            <input
              type="date"
              value={form.preffered_date}
              onChange={(e) =>
                setForm({ ...form, preffered_date: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Prayer Intention
            </label>
            <textarea
              rows={2}
              value={form.prayer_intention}
              onChange={(e) =>
                setForm({ ...form, prayer_intention: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Address
            </label>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSelectedDateFull}
            className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2 disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update Benefactor' : 'Add Benefactor'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Parish</th>
                <th className="px-4 py-3 text-left">Sponsoring Date</th>
                <th className="px-4 py-3 text-left">Slot</th>
                <th className="px-4 py-3 text-left">Preferred Date</th>
                <th className="px-4 py-3 text-left">Prayer Intention</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-400">
                    Loading...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-400">
                    No benefactors added yet.
                  </td>
                </tr>
              ) : (
                items.map((item, idx) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{idx + 1}</td>
                    <td className="px-4 py-3 font-medium text-charcoal">
                      {item.name}
                    </td>
                    <td className="px-4 py-3">{item.parish || '—'}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {item.sponsoring_date}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-primary-light text-primary">
                        {mealLabels[item.sponsoring_time] || item.sponsoring_time}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {item.preffered_date || '—'}
                    </td>
                    <td className="px-4 py-3 max-w-xs truncate">
                      {item.prayer_intention || '—'}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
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
