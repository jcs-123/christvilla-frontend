import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';

const initialForm = {
  name: '',
  designation: '',
  mobile_whatsapp: '',
  mobile_second: '',
  email: '',
  qualification: '',
  aadhaar: '',
  order_display: 1,
  parish: '',
  forane: '',
  blood_group: '',
  dob: '',
  feast_day: '',
  address: '',
};

export default function CaretakersManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState(null);

  const loadData = () => {
    setLoading(true);
    api
      .get('/admin/caretakers')
      .then((res) => setItems(res.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const reset = () => {
    setEditingId(null);
    setForm(initialForm);
    setFile(null);
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      name: item.name || '',
      designation: item.designation || '',
      mobile_whatsapp: item.mobile_whatsapp || '',
      mobile_second: item.mobile_second || '',
      email: item.email || '',
      qualification: item.qualification || '',
      aadhaar: item.aadhaar || '',
      order_display: item.order_display || 1,
      parish: item.parish || '',
      forane: item.forane || '',
      blood_group: item.blood_group || '',
      dob: item.dob || '',
      feast_day: item.feast_day || '',
      address: item.address || '',
    });
    setFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, String(v ?? '')));
    if (file) fd.append('image', file);

    try {
      if (editingId) {
        await api.put(`/admin/caretakers/${editingId}`, fd);
        toast.success('Updated staff record');
      } else {
        await api.post('/admin/caretakers', fd);
        toast.success('Added staff record');
      }
      reset();
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this staff record?')) return;
    await api.delete(`/admin/caretakers/${id}`);
    toast.success('Deleted');
    loadData();
  };

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-charcoal">
          Caretakers &amp; Office Staffs
        </h1>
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={setField('name')}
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
              onChange={setField('designation')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              WhatsApp Mobile
            </label>
            <input
              type="text"
              value={form.mobile_whatsapp}
              onChange={setField('mobile_whatsapp')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Second Mobile
            </label>
            <input
              type="text"
              value={form.mobile_second}
              onChange={setField('mobile_second')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={setField('email')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Qualification
            </label>
            <input
              type="text"
              value={form.qualification}
              onChange={setField('qualification')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Aadhaar No
            </label>
            <input
              type="text"
              value={form.aadhaar}
              onChange={setField('aadhaar')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Blood Group
            </label>
            <input
              type="text"
              value={form.blood_group}
              onChange={setField('blood_group')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Parish</label>
            <input
              type="text"
              value={form.parish}
              onChange={setField('parish')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Forane</label>
            <input
              type="text"
              value={form.forane}
              onChange={setField('forane')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">DOB</label>
            <input
              type="date"
              value={form.dob}
              onChange={setField('dob')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Feast Day
            </label>
            <input
              type="date"
              value={form.feast_day}
              onChange={setField('feast_day')}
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
              onChange={setField('order_display')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Address
            </label>
            <textarea
              rows={2}
              value={form.address}
              onChange={setField('address')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-primary-light file:text-primary"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update Staff' : 'Add Staff'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Photo</th>
                <th className="px-4 py-3 text-left">Name &amp; Role</th>
                <th className="px-4 py-3 text-left">Contact</th>
                <th className="px-4 py-3 text-left">Parish / Forane</th>
                <th className="px-4 py-3 text-center">Blood</th>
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
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400">
                    No caretakers or office staff added yet.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <img
                        src={getUploadUrl('caretakersAndOfficeStaffs', item.photo)}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover border"
                        onError={(e) => {
                          e.currentTarget.src = '/img/IMG_6381.JPG';
                        }}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-charcoal">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.designation}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">
                      <div>{item.mobile_whatsapp}</div>
                      <div>{item.email}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">
                      {item.parish} {item.forane ? `/ ${item.forane}` : ''}
                    </td>
                    <td className="px-4 py-3 text-center">{item.blood_group || '—'}</td>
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
