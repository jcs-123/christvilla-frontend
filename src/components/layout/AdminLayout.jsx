import React, { useState } from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Images,
  FolderHeart,
  Newspaper,
  BookOpen,
  Utensils,
  Users,
  UserCheck,
  Award,
  HeartHandshake,
  Briefcase,
  HandHeart,
  Home,
  Mail,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const menuGroups = [
  {
    title: 'Overview',
    items: [{ label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true }],
  },
  {
    title: 'Website Content',
    items: [
      { label: 'Slider Images', to: '/admin/sliders', icon: Images },
      { label: 'Photo Gallery', to: '/admin/gallery', icon: FolderHeart },
      { label: 'News & Events', to: '/admin/news', icon: Newspaper },
      { label: 'Bible Quotes', to: '/admin/bible', icon: BookOpen },
      { label: 'Food Donations', to: '/admin/food-donations', icon: Utensils },
      { label: 'Messages', to: '/admin/messages', icon: Mail },
    ],
  },
  {
    title: 'Administration & People',
    items: [
      { label: 'Board of Directors', to: '/admin/board-directors', icon: Users },
      { label: 'Former Directors', to: '/admin/former-directors', icon: UserCheck },
      { label: 'Trust Members', to: '/admin/trust-members', icon: Award },
      { label: 'Sisters Who Worked Here', to: '/admin/sisters', icon: HeartHandshake },
      { label: 'Caretakers & Staff', to: '/admin/caretakers', icon: Briefcase },
    ],
  },
  {
    title: 'Inmates & Sponsors',
    items: [
      { label: 'Inmates', to: '/admin/inmates', icon: Home },
      { label: 'Benefactors', to: '/admin/benefactors', icon: HandHeart },
    ],
  },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-charcoal text-gray-300 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
          <Link to="/admin" className="text-xl font-bold tracking-tight">
            <span className="text-white">CHRIST</span>
            <span className="text-primary">VILLA</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map(({ label, to, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                        isActive
                          ? 'bg-primary text-white shadow'
                          : 'text-gray-300 hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10 shrink-0 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-300 hover:bg-white/10 hover:text-white transition"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Public Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/15 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-base sm:text-lg font-semibold text-charcoal">
              Admin Management Portal
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="font-medium text-charcoal capitalize">
              {admin?.username || 'Admin'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
