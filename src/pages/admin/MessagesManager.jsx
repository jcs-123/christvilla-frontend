import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle, Trash2 } from 'lucide-react';
import api from '../../api/axios';

export default function MessagesManager() {
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setLoading(true);
    const query = filter === 'all' ? '' : `?status=${filter}`;
    api
      .get(`/admin/messages${query}`)
      .then((res) => setMessages(res.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, [filter]);

  const markChecked = async (id) => {
    await api.patch(`/admin/messages/${id}/check`);
    toast.success('Marked as checked');
    loadData();
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    await api.delete(`/admin/messages/${id}`);
    toast.success('Deleted');
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-charcoal">Messages</h1>
        <div className="inline-flex bg-white rounded-lg border p-1">
          {[
            { key: 'all', label: 'All' },
            { key: '0', label: 'Unread' },
            { key: '1', label: 'Checked' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition ${
                filter === tab.key
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:text-charcoal'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Contact</th>
                <th className="px-4 py-3 text-left">Subject / Message</th>
                <th className="px-4 py-3 text-center">Status</th>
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
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">
                    No messages found.
                  </td>
                </tr>
              ) : (
                messages.map((m) => (
                  <tr key={m._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-charcoal">{m.name}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">
                      {m.email && <div>{m.email}</div>}
                      {m.phone && <div>{m.phone}</div>}
                    </td>
                    <td className="px-4 py-3">
                      {m.subject && (
                        <div className="font-semibold text-charcoal text-xs mb-0.5">
                          {m.subject}
                        </div>
                      )}
                      <div className="text-gray-600 text-xs">{m.msg}</div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {m.status === 1 ? (
                        <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-100 text-emerald-700 font-medium">
                          Checked
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-xs bg-amber-100 text-amber-700 font-medium">
                          Unread
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      {m.status === 0 && (
                        <button
                          type="button"
                          onClick={() => markChecked(m._id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-emerald-50 text-emerald-700 rounded"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Check
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => remove(m._id)}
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
