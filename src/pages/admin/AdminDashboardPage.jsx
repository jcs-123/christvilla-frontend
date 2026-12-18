import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Images,
  FolderHeart,
  Newspaper,
  BookOpen,
  Utensils,
  Users,
  Home,
  HandHeart,
  Mail,
  HeartHandshake,
  Briefcase,
  Award,
} from 'lucide-react';
import api from '../../api/axios';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api
      .get('/admin/stats')
      .then((res) => setStats(res.data))
      .catch(() => setStats({}));
  }, []);

  const cards = [
    { label: 'Slider Images', value: stats?.sliders, to: '/admin/sliders', icon: Images, color: 'bg-emerald-500' },
    { label: 'Gallery Albums', value: stats?.albums, to: '/admin/gallery', icon: FolderHeart, color: 'bg-teal-500' },
    { label: 'News & Events', value: stats?.news, to: '/admin/news', icon: Newspaper, color: 'bg-blue-500' },
    { label: 'Bible Quotes', value: stats?.bible, to: '/admin/bible', icon: BookOpen, color: 'bg-indigo-500' },
    { label: 'Food Donations', value: stats?.foodDonations, to: '/admin/food-donations', icon: Utensils, color: 'bg-amber-500' },
    { label: 'Board Directors', value: stats?.boardDirectors, to: '/admin/board-directors', icon: Users, color: 'bg-lime-600' },
    { label: 'Trust Members', value: stats?.trustMembers, to: '/admin/trust-members', icon: Award, color: 'bg-cyan-600' },
    { label: 'Sisters', value: stats?.sisters, to: '/admin/sisters', icon: HeartHandshake, color: 'bg-pink-500' },
    { label: 'Caretakers & Staff', value: stats?.caretakers, to: '/admin/caretakers', icon: Briefcase, color: 'bg-violet-500' },
    { label: 'Inmates', value: stats?.inmates, to: '/admin/inmates', icon: Home, color: 'bg-rose-500' },
    { label: 'Benefactors', value: stats?.benefactors, to: '/admin/benefactors', icon: HandHeart, color: 'bg-green-600' },
    { label: 'Unread Messages', value: stats?.unreadMessages, to: '/admin/messages', icon: Mail, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">Dashboard Overview</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage Christ Villa Poor Home website content, administration directories,
          benefactors, and inmate records from one place.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map(({ label, value, to, icon: Icon, color }) => (
          <Link
            key={label}
            to={to}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 flex items-center gap-4 border border-gray-100"
          >
            <div
              className={`w-12 h-12 rounded-xl ${color} text-white flex items-center justify-center shrink-0`}
            >
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                {label}
              </p>
              <p className="text-2xl font-bold text-charcoal mt-0.5">
                {value === undefined ? '—' : value}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
