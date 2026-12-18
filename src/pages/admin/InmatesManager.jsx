import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, ChevronDown, ChevronUp } from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';

const emptyFamilyRow = () => ({
  name: '',
  address: '',
  qualification: '',
  age: '',
  job: '',
  salary: '',
  remarks: '',
});

const createInitialForm = () => ({
  regno: '',
  name: '',
  dob: '',
  date: '',
  address: '',
  father: '',
  mother: '',
  spouse: '',
  age: '',
  religion: '',
  sex: '',
  previous_job: '',
  diseases: '',
  disability: '',
  mental_health: '',
  height: '',
  weight: '',
  identification_mark: '',
  joining_reason: '',
  treatments: '',
  habits: '',
  willingness: '',
  free_jobs: '',
  relatives: '',
  spouseDetails: emptyFamilyRow(),
  childrenDetails: [
    emptyFamilyRow(),
    emptyFamilyRow(),
    emptyFamilyRow(),
    emptyFamilyRow(),
  ],
  siblingsDetails: [emptyFamilyRow(), emptyFamilyRow(), emptyFamilyRow()],
});

const familyCols = [
  { key: 'name', label: 'Name' },
  { key: 'address', label: 'Address' },
  { key: 'qualification', label: 'Qualification' },
  { key: 'age', label: 'Age' },
  { key: 'job', label: 'Job' },
  { key: 'salary', label: 'Salary' },
  { key: 'remarks', label: 'Remarks' },
];

export default function InmatesManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(createInitialForm);
  const [file, setFile] = useState(null);

  const loadData = () => {
    setLoading(true);
    api
      .get('/admin/inmates')
      .then((res) => setItems(res.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const reset = () => {
    setEditingId(null);
    setForm(createInitialForm());
    setFile(null);
  };

  const padRows = (rows, count) => {
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push({ ...emptyFamilyRow(), ...(rows?.[i] || {}) });
    }
    return out;
  };

  const handleEdit = async (id) => {
    try {
      const res = await api.get(`/admin/inmates/${id}`);
      const d = res.data;
      setEditingId(d._id);
      setForm({
        regno: d.regno || '',
        name: d.name || '',
        dob: d.dob || '',
        date: d.date || '',
        address: d.address || '',
        father: d.father || '',
        mother: d.mother || '',
        spouse: d.spouse || '',
        age: d.age || '',
        religion: d.religion || '',
        sex: d.sex || '',
        previous_job: d.previous_job || '',
        diseases: d.diseases || '',
        disability: d.disability || '',
        mental_health: d.mental_health || '',
        height: d.height || '',
        weight: d.weight || '',
        identification_mark: d.identification_mark || '',
        joining_reason: d.joining_reason || '',
        treatments: d.treatments || '',
        habits: d.habits || '',
        willingness: d.willingness || '',
        free_jobs: d.free_jobs || '',
        relatives: d.relatives || '',
        spouseDetails: { ...emptyFamilyRow(), ...(d.spouseDetails || {}) },
        childrenDetails: padRows(d.childrenDetails, 4),
        siblingsDetails: padRows(d.siblingsDetails, 3),
      });
      setShowForm(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      toast.error('Failed to load inmate record');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (['spouseDetails', 'childrenDetails', 'siblingsDetails'].includes(k)) {
        fd.append(k, JSON.stringify(v));
      } else {
        fd.append(k, String(v ?? ''));
      }
    });
    if (file) fd.append('image', file);

    try {
      if (editingId) {
        await api.put(`/admin/inmates/${editingId}`, fd);
        toast.success('Inmate record updated');
      } else {
        await api.post('/admin/inmates', fd);
        toast.success('Inmate record added');
      }
      reset();
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inmate and all family records?')) return;
    await api.delete(`/admin/inmates/${id}`);
    toast.success('Deleted');
    loadData();
  };

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const updateArrayRow = (listKey, idx, colKey, val) => {
    setForm((prev) => {
      const updated = prev[listKey].map((row, i) =>
        i === idx ? { ...row, [colKey]: val } : row
      );
      return { ...prev, [listKey]: updated };
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-charcoal">Inmates Registry</h1>
          <p className="text-sm text-gray-500">
            Complete admission records, health conditions, and family details.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-sm border px-3 py-1.5 rounded-lg bg-white"
            >
              <X className="w-4 h-4" /> Cancel Edit
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="inline-flex items-center gap-1.5 text-sm bg-white border border-gray-300 px-3.5 py-2 rounded-lg font-medium"
          >
            {showForm ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            {showForm ? 'Hide Form' : 'Add Inmate Form'}
          </button>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            {editingId ? 'Edit Inmate Record' : 'New Inmate Admission Form'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Register No. *
              </label>
              <input
                type="text"
                value={form.regno}
                onChange={setField('regno')}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Full Name *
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
                Joining Date
              </label>
              <input
                type="date"
                value={form.date}
                onChange={setField('date')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          <div>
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Father</label>
              <input
                type="text"
                value={form.father}
                onChange={setField('father')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Mother</label>
              <input
                type="text"
                value={form.mother}
                onChange={setField('mother')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Wife / Husband
              </label>
              <input
                type="text"
                value={form.spouse}
                onChange={setField('spouse')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Age</label>
              <input
                type="number"
                value={form.age}
                onChange={setField('age')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Religion
              </label>
              <input
                type="text"
                value={form.religion}
                onChange={setField('religion')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Sex</label>
              <input
                type="text"
                value={form.sex}
                onChange={setField('sex')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Previous Job
              </label>
              <input
                type="text"
                value={form.previous_job}
                onChange={setField('previous_job')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          <div className="border-t pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-3">
              Health Condition
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                ['diseases', 'Diseases'],
                ['disability', 'Disability'],
                ['mental_health', 'Mental Health'],
                ['height', 'Height'],
                ['weight', 'Weight'],
              ].map(([k, lbl]) => (
                <div key={k}>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    {lbl}
                  </label>
                  <input
                    type="text"
                    value={form[k]}
                    onChange={setField(k)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Identification Mark
              </label>
              <textarea
                rows={2}
                value={form.identification_mark}
                onChange={setField('identification_mark')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Reason for joining Christ Villa
              </label>
              <textarea
                rows={2}
                value={form.joining_reason}
                onChange={setField('joining_reason')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Specific treatment or treatment center
              </label>
              <textarea
                rows={2}
                value={form.treatments}
                onChange={setField('treatments')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Habits (bidi, chewing, drugs, tobacco)
              </label>
              <textarea
                rows={2}
                value={form.habits}
                onChange={setField('habits')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                If yes, willing to stop?
              </label>
              <textarea
                rows={2}
                value={form.willingness}
                onChange={setField('willingness')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Jobs that can be done for free
              </label>
              <textarea
                rows={2}
                value={form.free_jobs}
                onChange={setField('free_jobs')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Relatives Summary
            </label>
            <textarea
              rows={2}
              value={form.relatives}
              onChange={setField('relatives')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>

          <div className="border-t pt-5 space-y-4 overflow-x-auto">
            <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal">
              Spouse, Children (up to 4) &amp; Siblings (up to 3) Details
            </h3>

            <table className="w-full text-xs border border-gray-200 min-w-[720px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-2 text-left border">Relation</th>
                  {familyCols.map((c) => (
                    <th key={c.key} className="p-2 text-left border">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2 font-semibold bg-gray-50 border">Spouse</td>
                  {familyCols.map((c) => (
                    <td key={c.key} className="p-1 border">
                      <input
                        type="text"
                        value={form.spouseDetails[c.key]}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            spouseDetails: {
                              ...form.spouseDetails,
                              [c.key]: e.target.value,
                            },
                          })
                        }
                        className="w-full px-2 py-1 border border-gray-200 rounded"
                      />
                    </td>
                  ))}
                </tr>
                {form.childrenDetails.map((child, idx) => (
                  <tr key={`child-${idx}`}>
                    <td className="p-2 font-semibold bg-gray-50 border">
                      Child {idx + 1}
                    </td>
                    {familyCols.map((c) => (
                      <td key={c.key} className="p-1 border">
                        <input
                          type="text"
                          value={child[c.key]}
                          onChange={(e) =>
                            updateArrayRow(
                              'childrenDetails',
                              idx,
                              c.key,
                              e.target.value
                            )
                          }
                          className="w-full px-2 py-1 border border-gray-200 rounded"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
                {form.siblingsDetails.map((sib, idx) => (
                  <tr key={`sib-${idx}`}>
                    <td className="p-2 font-semibold bg-gray-50 border">
                      Sibling {idx + 1}
                    </td>
                    {familyCols.map((c) => (
                      <td key={c.key} className="p-1 border">
                        <input
                          type="text"
                          value={sib[c.key]}
                          onChange={(e) =>
                            updateArrayRow(
                              'siblingsDetails',
                              idx,
                              c.key,
                              e.target.value
                            )
                          }
                          className="w-full px-2 py-1 border border-gray-200 rounded"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t pt-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Inmate Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="text-sm file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-primary-light file:text-primary"
              />
            </div>
            <button
              type="submit"
              className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              {editingId ? 'Update Inmate' : 'Save Inmate'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Photo</th>
                <th className="px-4 py-3 text-left">Reg No</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">DOB</th>
                <th className="px-4 py-3 text-left">Joining Date</th>
                <th className="px-4 py-3 text-left">Age / Sex</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400">
                    Loading...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400">
                    No inmates registered yet.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <img
                        src={getUploadUrl('inmates', item.photo)}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover border"
                        onError={(e) => {
                          e.currentTarget.src = '/img/IMG_6381.JPG';
                        }}
                      />
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{item.regno}</td>
                    <td className="px-4 py-3 font-medium text-charcoal">
                      {item.name}
                    </td>
                    <td className="px-4 py-3">{item.dob || '—'}</td>
                    <td className="px-4 py-3">{item.date || '—'}</td>
                    <td className="px-4 py-3">
                      {item.age || '—'} {item.sex ? `/ ${item.sex}` : ''}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleEdit(item._id)}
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
