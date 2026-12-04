import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Loader2 } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HeroWaves from './components/HeroWaves';
import TrustedBrandsSection from './components/TrustedBrandsSection';
import TechStackSection from './components/TechStackSection';
import IndustriesSection from './components/IndustriesSection';
import FeaturedProjectsSection from './components/FeaturedProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import WhatSetsUsApartSection from './components/WhatSetsUsApartSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { AuthProvider, useAuth } from './context/AuthContext';

const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const AdminLoginPage = lazy(() => import('./components/admin/AdminLoginPage'));

function checkIsAdminRoute() {
  return (
    window.location.pathname.startsWith('/admin') ||
    window.location.hash.startsWith('#/admin') ||
    window.location.hash === '#admin'
  );
}

function AdminRouteLoader({ message }) {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-center justify-center gap-3 text-[#101B3A]">
      <Loader2 className="w-7 h-7 animate-spin text-[#075BFF]" />
      <p className="text-[14px] font-medium text-[#64748B]">{message}</p>
    </div>
  );
}

function ProtectedAdminRoute({ onExitAdmin }) {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return <AdminRouteLoader message="Verifying administrator session..." />;
  }

  return (
    <Suspense fallback={<AdminRouteLoader message="Loading admin portal..." />}>
      {!user || !isAdmin ? (
        <AdminLoginPage onBackToSite={onExitAdmin} />
      ) : (
        <AdminDashboard onExitAdmin={onExitAdmin} />
      )}
    </Suspense>
  );
}

function AppContent() {
  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdminRoute);

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(checkIsAdminRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleExitAdmin = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return <ProtectedAdminRoute onExitAdmin={handleExitAdmin} />;
  }

  return (
    <>
      <Navbar />

      <div className="w-full bg-white flex flex-col pt-[76px] sm:pt-[94px] lg:pt-[102px] overflow-x-clip">
        {/* Above-the-Fold Hero */}
        <div className="relative min-h-0 lg:min-h-[calc(100vh-102px)] w-full bg-white flex flex-col overflow-hidden">
          <main className="relative flex-1 w-full flex flex-col items-center justify-start pt-5 pb-14 sm:pt-7 sm:pb-16 lg:justify-center lg:pt-0 lg:max-h-[720px] xl:max-h-[820px] lg:pb-12">
            <HeroSection />
          </main>
          <HeroWaves />
        </div>

        {/* Section 1: Trusted by Leading Brands */}
        <TrustedBrandsSection />

        {/* Section 2: Technology Expertise */}
        <TechStackSection />

        {/* Section 3: Industries We Serve */}
        <IndustriesSection />

        {/* Featured Projects */}
        <FeaturedProjectsSection />

        {/* Section 4: Loved by Visionaries */}
        <TestimonialsSection />

        {/* Section 5: What Sets Us Apart */}
        <WhatSetsUsApartSection />

        {/* Section 6: Contact WebZeno + Project Enquiry */}
        <ContactSection />

        {/* Section 7: Premium Footer */}
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
