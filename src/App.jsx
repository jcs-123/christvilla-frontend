import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/layout/AdminLayout';

import HomePage from './pages/public/HomePage';
import { AboutPage, MammaPage, OrphanagePage } from './pages/public/AboutPages';
import {
  BoardOfDirectorsPage,
  FormerDirectorsPage,
  TrustMembersPage,
  SistersPage,
  CaretakersPage,
  BirthdaysPage,
} from './pages/public/DirectoryPages';
import {
  DocumentsNeededPage,
  InstitutionsAtCompoundPage,
  StAnnsPage,
  ManakkodySavioHomePage,
  PrayerOrderPage,
} from './pages/public/StaticInfoPages';
import SponsorsPage from './pages/public/SponsorsPage';
import DonationPage from './pages/public/DonationPage';
import ContactPage from './pages/public/ContactPage';
import PhotoGalleryPage from './pages/public/PhotoGalleryPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import SliderManager from './pages/admin/SliderManager';
import GalleryManager from './pages/admin/GalleryManager';
import NewsManager from './pages/admin/NewsManager';
import BibleManager from './pages/admin/BibleManager';
import FoodDonationsManager from './pages/admin/FoodDonationsManager';
import PersonCrudPage from './pages/admin/PersonCrudPage';
import CaretakersManager from './pages/admin/CaretakersManager';
import BenefactorsManager from './pages/admin/BenefactorsManager';
import InmatesManager from './pages/admin/InmatesManager';
import MessagesManager from './pages/admin/MessagesManager';

function ProtectedAdminRoute({ children }) {
  const { admin, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-500">
        Verifying session...
      </div>
    );
  }
  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/Christvilla/about" element={<AboutPage />} />
            <Route path="/mamma" element={<MammaPage />} />
            <Route path="/orphanage" element={<OrphanagePage />} />

            <Route path="/BoardOfDirectors" element={<BoardOfDirectorsPage />} />
            <Route path="/FormerDirectors" element={<FormerDirectorsPage />} />
            <Route path="/TrustMembers" element={<TrustMembersPage />} />
            <Route path="/Sisters" element={<SistersPage />} />
            <Route path="/CaretakersAndOfficeStaff" element={<CaretakersPage />} />

            <Route
              path="/InstitutionsAtCompount"
              element={<InstitutionsAtCompoundPage />}
            />
            <Route
              path="/InstitutionsAtCompound"
              element={<InstitutionsAtCompoundPage />}
            />
            <Route path="/StAnns" element={<StAnnsPage />} />
            <Route
              path="/ManakkodySavioHome"
              element={<ManakkodySavioHomePage />}
            />

            <Route path="/Birthdays" element={<BirthdaysPage />} />
            <Route path="/PrayerOrder" element={<PrayerOrderPage />} />
            <Route path="/DocumentsNeeded" element={<DocumentsNeededPage />} />

            <Route
              path="/sponsorsAndPrayerIntentions"
              element={<SponsorsPage />}
            />
            <Route path="/Donation" element={<DonationPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/photoGallery/:id" element={<PhotoGalleryPage />} />
          </Route>

          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminLayout />
              </ProtectedAdminRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="sliders" element={<SliderManager />} />
            <Route path="gallery" element={<GalleryManager />} />
            <Route path="news" element={<NewsManager />} />
            <Route path="bible" element={<BibleManager />} />
            <Route path="food-donations" element={<FoodDonationsManager />} />
            <Route path="messages" element={<MessagesManager />} />
            <Route
              path="board-directors"
              element={
                <PersonCrudPage
                  title="Board of Directors"
                  endpoint="/admin/board-directors"
                  uploadFolder="boardOfDirectors"
                />
              }
            />
            <Route
              path="former-directors"
              element={
                <PersonCrudPage
                  title="Former Directors"
                  endpoint="/admin/former-directors"
                  uploadFolder="formerDirectors"
                />
              }
            />
            <Route
              path="trust-members"
              element={
                <PersonCrudPage
                  title="Trust Members"
                  endpoint="/admin/trust-members"
                  uploadFolder="trustmembers"
                />
              }
            />
            <Route
              path="sisters"
              element={
                <PersonCrudPage
                  title="Sisters Who Worked Here"
                  endpoint="/admin/sisters"
                  uploadFolder="sistersWhoWorkedHere"
                  showDates
                />
              }
            />
            <Route path="caretakers" element={<CaretakersManager />} />
            <Route path="benefactors" element={<BenefactorsManager />} />
            <Route path="inmates" element={<InmatesManager />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
