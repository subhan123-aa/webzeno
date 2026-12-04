import React, { useState, useEffect, useCallback } from 'react';
import {
  Home,
  Mail,
  Building2,
  FolderKanban,
  Layers,
  Heart,
  Settings,
  Menu,
  Bell,
  User,
  ChevronDown,
  X,
  ExternalLink,
  LogOut,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import {
  collection,
  doc,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import webzenoLogo from '../../assets/webzeno-logo.png';
import { auth, db } from '../../lib/firebase';
import { deleteStorageAsset } from '../../lib/storageUpload';
import { useAuth } from '../../context/AuthContext';
import {
  INITIAL_BRANDS,
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_TESTIMONIALS,
  INITIAL_SETTINGS,
} from './adminData';
import DashboardHome, { getServicePillStyle } from './DashboardHome';
import EnquiriesPage, { ENQUIRY_STATUSES } from './EnquiriesPage';
import BrandsPage from './BrandsPage';
import ProjectsPage from './ProjectsPage';
import ServicesPage from './ServicesPage';
import TestimonialsPage from './TestimonialsPage';
import SettingsPage from './SettingsPage';

const INITIAL_LOADING_MAP = {
  enquiries: true,
  brands: true,
  projects: true,
  services: true,
  testimonials: true,
  settings: true,
};

const EMPTY_ERROR_MAP = {
  enquiries: '',
  brands: '',
  projects: '',
  services: '',
  testimonials: '',
  settings: '',
};

function formatFirebaseError(collectionLabel, err, uid) {
  const msg = err?.message || '';
  const isPerm =
    err?.code === 'permission-denied' ||
    msg.toLowerCase().includes('insufficient permissions');

  if (isPerm) {
    return `Permission denied for "${collectionLabel}". Publish the updated firestore.rules in Firebase Console and verify admins/${uid || '{uid}'} has role: "admin" and active: true.`;
  }
  return msg || `Failed to sync "${collectionLabel}" from Firestore.`;
}

export default function AdminDashboard({ onExitAdmin }) {
  const { user, adminProfile, logout } = useAuth();

  const [enquiries, setEnquiries] = useState([]);
  const [brands, setBrands] = useState([]);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);

  const [collectionLoading, setCollectionLoading] = useState(INITIAL_LOADING_MAP);
  const [collectionErrors, setCollectionErrors] = useState(EMPTY_ERROR_MAP);
  const [actionError, setActionError] = useState('');
  const [syncGeneration, setSyncGeneration] = useState(0);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);
  const [sidebarCollapsedDesktop, setSidebarCollapsedDesktop] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Real-time Firestore listeners for all Admin modules with isolated per-collection states
  useEffect(() => {
    if (!db) {
      setCollectionLoading({
        enquiries: false,
        brands: false,
        projects: false,
        services: false,
        testimonials: false,
        settings: false,
      });
      return undefined;
    }

    setCollectionLoading(INITIAL_LOADING_MAP);
    setCollectionErrors(EMPTY_ERROR_MAP);
    setActionError('');

    const markLoaded = (key) => {
      setCollectionLoading((prev) => (prev[key] ? { ...prev, [key]: false } : prev));
      setCollectionErrors((prev) => (prev[key] ? { ...prev, [key]: '' } : prev));
    };

    const markError = (key, label) => (err) => {
      setCollectionLoading((prev) => ({ ...prev, [key]: false }));
      setCollectionErrors((prev) => ({
        ...prev,
        [key]: formatFirebaseError(label, err, user?.uid),
      }));
    };

    let cancelled = false;
    const unsubs = [];

    const startListeners = async () => {
      if (auth?.currentUser) {
        try {
          await auth.currentUser.getIdToken(true);
        } catch {
          // Continue with existing session token if force-refresh is offline
        }
      }
      if (cancelled) return;

      unsubs.push(
        onSnapshot(
          query(collection(db, 'enquiries'), orderBy('createdAt', 'desc')),
          (snapshot) => {
            setEnquiries(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
            markLoaded('enquiries');
          },
          markError('enquiries', 'enquiries'),
        ),
        onSnapshot(
          collection(db, 'brands'),
          (snapshot) => {
            setBrands(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
            markLoaded('brands');
          },
          markError('brands', 'brands'),
        ),
        onSnapshot(
          collection(db, 'projects'),
          (snapshot) => {
            setProjects(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
            markLoaded('projects');
          },
          markError('projects', 'projects'),
        ),
        onSnapshot(
          collection(db, 'services'),
          (snapshot) => {
            setServices(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
            markLoaded('services');
          },
          markError('services', 'services'),
        ),
        onSnapshot(
          collection(db, 'testimonials'),
          (snapshot) => {
            setTestimonials(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
            markLoaded('testimonials');
          },
          markError('testimonials', 'testimonials'),
        ),
        onSnapshot(
          doc(db, 'settings', 'general'),
          (snapshot) => {
            if (snapshot.exists()) {
              setSettings({ ...INITIAL_SETTINGS, ...snapshot.data() });
            }
            markLoaded('settings');
          },
          markError('settings', 'settings/general'),
        ),
      );
    };

    startListeners();

    return () => {
      cancelled = true;
      unsubs.forEach((unsub) => unsub());
    };
  }, [user?.uid, syncGeneration]);

  const loadingData = Object.values(collectionLoading).some(Boolean);
  const failedCollections = Object.entries(collectionErrors).filter(([, msg]) => Boolean(msg));

  const unreadNewCount = enquiries.filter((e) => (e.status || 'New') === 'New').length;
  const totalEnquiriesCount = enquiries.length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', Icon: Home },
    { id: 'enquiries', label: 'Enquiries', Icon: Mail, badge: unreadNewCount },
    { id: 'brands', label: 'Brands Management', Icon: Building2 },
    { id: 'projects', label: 'Projects', Icon: FolderKanban },
    { id: 'services', label: 'Services', Icon: Layers },
    { id: 'testimonials', label: 'Testimonials', Icon: Heart },
    { id: 'settings', label: 'Settings', Icon: Settings },
  ];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpenMobile(false);
    setNotifOpen(false);
    setProfileMenuOpen(false);
  };

  const runWrite = useCallback(
    async (label, fn, { rethrow = false } = {}) => {
      setActionError('');
      try {
        return await fn();
      } catch (err) {
        const formatted = formatFirebaseError(label, err, user?.uid);
        setActionError(formatted);
        if (rethrow) {
          throw new Error(formatted);
        }
        return null;
      }
    },
    [user?.uid],
  );

  const handleEnquiryStatusChange = async (id, status) => {
    if (!db) return;
    await runWrite('enquiries', async () => {
      await updateDoc(doc(db, 'enquiries', id), { status, updatedAt: serverTimestamp() });
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry((prev) => ({ ...prev, status }));
      }
    });
  };

  const handleDeleteEnquiry = async (id) => {
    if (!db) return;
    await runWrite('enquiries', async () => {
      await deleteDoc(doc(db, 'enquiries', id));
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(null);
      }
    });
  };

  const handleSaveBrand = async (data, editId) => {
    if (!db) return;
    await runWrite(
      'brands',
      async () => {
        if (editId) {
          await updateDoc(doc(db, 'brands', editId), { ...data, updatedAt: serverTimestamp() });
        } else {
          await addDoc(collection(db, 'brands'), { ...data, createdAt: serverTimestamp() });
        }
      },
      { rethrow: true },
    );
  };

  const handleToggleBrand = async (id) => {
    if (!db) return;
    const target = brands.find((b) => b.id === id);
    if (!target) return;
    await runWrite('brands', () =>
      updateDoc(doc(db, 'brands', id), {
        active: !(target.active !== false),
        updatedAt: serverTimestamp(),
      }),
    );
  };

  const handleDeleteBrand = async (brandOrId) => {
    if (!db) return;
    const brand =
      typeof brandOrId === 'string'
        ? brands.find((b) => b.id === brandOrId) || { id: brandOrId }
        : brandOrId;
    if (!brand?.id) return;
    await runWrite('brands', async () => {
      await deleteDoc(doc(db, 'brands', brand.id));
      if (brand.logoStoragePath) {
        await deleteStorageAsset(brand.logoStoragePath);
      }
    });
  };

  const handleSeedDefaultBrands = useCallback(async () => {
    if (!db || brands.length > 0) return;
    await runWrite('brands', () =>
      Promise.all(
        INITIAL_BRANDS.map(({ id: _ignore, ...item }) =>
          addDoc(collection(db, 'brands'), { ...item, createdAt: serverTimestamp() }),
        ),
      ),
    );
  }, [brands.length, runWrite]);

  const handleSaveProject = async (data, editId) => {
    if (!db) return;
    await runWrite(
      'projects',
      async () => {
        if (editId) {
          await updateDoc(doc(db, 'projects', editId), { ...data, updatedAt: serverTimestamp() });
        } else {
          await addDoc(collection(db, 'projects'), { ...data, createdAt: serverTimestamp() });
        }
      },
      { rethrow: true },
    );
  };

  const handleToggleProjectFeatured = async (id) => {
    if (!db) return;
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    await runWrite('projects', () =>
      updateDoc(doc(db, 'projects', id), {
        featured: !(target.featured === true),
        updatedAt: serverTimestamp(),
      }),
    );
  };

  const handleDeleteProject = async (projectOrId) => {
    if (!db) return;
    const project =
      typeof projectOrId === 'string'
        ? projects.find((p) => p.id === projectOrId) || { id: projectOrId }
        : projectOrId;
    if (!project?.id) return;
    await runWrite('projects', async () => {
      await deleteDoc(doc(db, 'projects', project.id));
      if (project.coverStoragePath) {
        await deleteStorageAsset(project.coverStoragePath);
      }
      if (Array.isArray(project.screenshots)) {
        await Promise.all(
          project.screenshots
            .map((s) => (s && typeof s === 'object' ? s.storagePath : ''))
            .filter(Boolean)
            .map((p) => deleteStorageAsset(p)),
        );
      }
    });
  };

  const handleSeedDefaultProjects = useCallback(async () => {
    if (!db || projects.length > 0) return;
    await runWrite('projects', () =>
      Promise.all(
        INITIAL_PROJECTS.map(({ id: _ignore, ...item }) =>
          addDoc(collection(db, 'projects'), { ...item, createdAt: serverTimestamp() }),
        ),
      ),
    );
  }, [projects.length, runWrite]);

  const handleSaveService = async (data, editId) => {
    if (!db) return;
    await runWrite('services', async () => {
      if (editId) {
        await updateDoc(doc(db, 'services', editId), { ...data, updatedAt: serverTimestamp() });
      } else {
        await addDoc(collection(db, 'services'), { ...data, createdAt: serverTimestamp() });
      }
    });
  };

  const handleToggleService = async (id) => {
    if (!db) return;
    const target = services.find((s) => s.id === id);
    if (!target) return;
    await runWrite('services', () =>
      updateDoc(doc(db, 'services', id), { active: !target.active }),
    );
  };

  const handleDeleteService = async (id) => {
    if (!db) return;
    await runWrite('services', () => deleteDoc(doc(db, 'services', id)));
  };

  const handleSaveTestimonial = async (data, editId) => {
    if (!db) return;
    await runWrite('testimonials', async () => {
      if (editId) {
        await updateDoc(doc(db, 'testimonials', editId), { ...data, updatedAt: serverTimestamp() });
      } else {
        await addDoc(collection(db, 'testimonials'), { ...data, createdAt: serverTimestamp() });
      }
    });
  };

  const handleToggleFeatured = async (id) => {
    if (!db) return;
    const target = testimonials.find((t) => t.id === id);
    if (!target) return;
    await runWrite('testimonials', () =>
      updateDoc(doc(db, 'testimonials', id), { featured: !target.featured }),
    );
  };

  const handleDeleteTestimonial = async (id) => {
    if (!db) return;
    await runWrite('testimonials', () => deleteDoc(doc(db, 'testimonials', id)));
  };

  const handleSaveSettings = async (nextSettings) => {
    if (!db) return;
    await runWrite(
      'settings/general',
      () =>
        setDoc(
          doc(db, 'settings', 'general'),
          { ...nextSettings, updatedAt: serverTimestamp() },
          { merge: true },
        ),
      { rethrow: true },
    );
  };

  const handleSeedInitialContent = useCallback(async () => {
    if (!db) return;
    await runWrite(
      'seed-initial-content',
      async () => {
        if (brands.length === 0) {
          await Promise.all(
            INITIAL_BRANDS.map(({ id: _ignore, ...item }) =>
              addDoc(collection(db, 'brands'), { ...item, createdAt: serverTimestamp() }),
            ),
          );
        }
        if (projects.length === 0) {
          await Promise.all(
            INITIAL_PROJECTS.map(({ id: _ignore, ...item }) =>
              addDoc(collection(db, 'projects'), { ...item, createdAt: serverTimestamp() }),
            ),
          );
        }
        if (services.length === 0) {
          await Promise.all(
            INITIAL_SERVICES.map(({ id: _ignore, ...item }) =>
              addDoc(collection(db, 'services'), { ...item, createdAt: serverTimestamp() }),
            ),
          );
        }
        if (testimonials.length === 0) {
          await Promise.all(
            INITIAL_TESTIMONIALS.map(({ id: _ignore, ...item }) =>
              addDoc(collection(db, 'testimonials'), { ...item, createdAt: serverTimestamp() }),
            ),
          );
        }
        await setDoc(
          doc(db, 'settings', 'general'),
          { ...INITIAL_SETTINGS, updatedAt: serverTimestamp() },
          { merge: true },
        );
      },
      { rethrow: true },
    );
  }, [brands.length, projects.length, services.length, testimonials.length, runWrite]);

  const handleHamburgerClick = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpenMobile((prev) => !prev);
    } else {
      setSidebarCollapsedDesktop((prev) => !prev);
    }
  };

  const adminDisplayName = adminProfile?.name || settings.adminName || user?.email || 'Subhan Ali';
  const adminRoleLabel = adminProfile?.role || settings.adminRole || 'Administrator';

  return (
    <div className="min-h-screen w-full bg-white text-[#101B3A] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpenMobile && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpenMobile(false)}
          className="fixed inset-0 z-30 bg-[#101B3A]/25 lg:hidden"
        />
      )}

      {/* Fixed Left Sidebar */}
      <aside
        aria-label="Admin Navigation"
        className={`fixed inset-y-0 left-0 z-40 w-[248px] bg-white border-r border-[#EAECEF] flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpenMobile ? 'translate-x-0' : '-translate-x-full'
        } ${sidebarCollapsedDesktop ? 'lg:-translate-x-full' : 'lg:translate-x-0'}`}
      >
        <div>
          {/* Logo Header */}
          <div className="h-[68px] px-5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleSelectTab('dashboard')}
              className="inline-flex items-center cursor-pointer focus:outline-none"
              aria-label="WebZeno Admin Home"
            >
              <img
                src={webzenoLogo}
                alt="WebZeno"
                className="w-[152px] h-auto object-contain"
              />
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpenMobile(false)}
              aria-label="Close sidebar"
              className="lg:hidden w-8 h-8 rounded-lg border border-[#EAECEF] flex items-center justify-center text-[#475569] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="px-3.5 pt-3 space-y-1">
            {navItems.map(({ id, label, Icon, badge }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectTab(id)}
                  className={`w-full flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[14px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EBF2FF] text-[#075BFF] font-semibold'
                      : 'text-[#101B3A] font-medium hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon
                      className={`w-[18px] h-[18px] ${
                        isActive ? 'text-[#075BFF]' : 'text-[#475569]'
                      }`}
                      strokeWidth={1.85}
                    />
                    <span>{label}</span>
                  </span>
                  {typeof badge === 'number' && badge > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[26px] h-[20px] rounded-full bg-[#EF4444] px-1.5 text-[11px] font-bold text-white">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile Block */}
        <div className="relative border-t border-[#EAECEF] p-3.5">
          <button
            type="button"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
            className="w-full flex items-center justify-between rounded-[10px] p-2 hover:bg-[#F8FAFC] transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#EEF2F6] flex items-center justify-center shrink-0 text-[#475569]">
                <User className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold text-[#101B3A] truncate">
                  {adminDisplayName}
                </div>
                <div className="text-[12px] text-[#64748B] truncate">
                  {adminRoleLabel}
                </div>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-[#475569] shrink-0" />
          </button>

          {profileMenuOpen && (
            <div className="absolute left-3.5 right-3.5 bottom-full mb-2 rounded-[12px] bg-white border border-[#E5E9F0] p-1.5 shadow-lg z-50">
              <button
                type="button"
                onClick={() => handleSelectTab('settings')}
                className="w-full text-left rounded-lg px-3 py-2 text-[13px] font-medium text-[#101B3A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                Account Settings
              </button>
              <button
                type="button"
                onClick={onExitAdmin}
                className="w-full flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium text-[#075BFF] hover:bg-[#EEF4FF] cursor-pointer"
              >
                <span>View Live Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <span>Sign Out</span>
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div
        className={`flex-1 min-w-0 flex flex-col transition-all duration-200 ${
          sidebarCollapsedDesktop ? 'lg:pl-0' : 'lg:pl-[248px]'
        }`}
      >
        {/* Compact Top Header */}
        <header className="h-[64px] bg-white border-b border-[#EAECEF] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-20">
          <button
            type="button"
            onClick={handleHamburgerClick}
            aria-label="Toggle navigation sidebar"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#101B3A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.85} />
          </button>

          <div className="flex items-center gap-3 relative">
            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              className="relative w-9 h-9 rounded-[10px] border border-[#E5E9F0] bg-white hover:bg-[#F8FAFC] flex items-center justify-center text-[#101B3A] transition-colors cursor-pointer"
            >
              <Bell className="w-[17px] h-[17px]" strokeWidth={1.85} />
              {unreadNewCount > 0 && (
                <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#EF4444]" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 w-[290px] rounded-[14px] bg-white border border-[#E5E9F0] p-3 shadow-lg z-40 text-left">
                <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
                  <span className="text-[13px] font-bold text-[#101B3A]">Notifications</span>
                  <span className="text-[11.5px] font-semibold text-[#075BFF]">
                    {unreadNewCount} new
                  </span>
                </div>
                <div className="mt-2 space-y-1.5 max-h-[220px] overflow-y-auto">
                  {enquiries.slice(0, 4).map((enq) => (
                    <button
                      key={enq.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        setSelectedEnquiry(enq);
                      }}
                      className="w-full text-left rounded-lg p-2 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                    >
                      <div className="text-[12.5px] font-semibold text-[#101B3A]">
                        {enq.fullName || enq.name}
                      </div>
                      <div className="text-[11.5px] text-[#64748B] truncate">
                        {enq.service} • {enq.date}
                      </div>
                    </button>
                  ))}
                  {enquiries.length === 0 && (
                    <div className="py-4 text-center text-[12px] text-[#64748B]">
                      No enquiries yet.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Profile Button */}
            <button
              type="button"
              onClick={() => handleSelectTab('settings')}
              aria-label="Profile settings"
              className="w-9 h-9 rounded-full bg-[#EEF2F6] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569] transition-colors cursor-pointer"
            >
              <User className="w-[17px] h-[17px]" strokeWidth={1.85} />
            </button>

            <button
              type="button"
              onClick={logout}
              aria-label="Sign out"
              title="Sign out"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 rounded-[10px] border border-[#E5E9F0] bg-white hover:bg-red-50 hover:text-red-600 hover:border-red-200 px-3 text-[12.5px] font-medium text-[#475569] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Active Page Body */}
        <main className="flex-1 bg-white px-4 sm:px-8 py-6 sm:py-8">
          <div className="max-w-[1220px] mx-auto">
            {(failedCollections.length > 0 || actionError) && (
              <div
                role="alert"
                className="mb-5 rounded-[12px] bg-red-50 border border-red-200 px-4 py-3.5 text-[13px] text-red-900"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="font-semibold text-red-900">
                        Firebase Permission / Sync Issue Detected
                      </div>
                      {actionError && <p className="text-red-800">{actionError}</p>}
                      {failedCollections.map(([key, msg]) => (
                        <p key={key} className="text-red-800">
                          <span className="font-semibold uppercase text-[11px] tracking-wider mr-1.5 px-1.5 py-0.5 rounded bg-red-100">
                            {key}
                          </span>
                          {msg}
                        </p>
                      ))}
                      {user?.uid && (
                        <p className="text-[12px] text-red-700 pt-0.5">
                          Signed-in Auth UID:{' '}
                          <code className="px-1.5 py-0.5 rounded bg-white border border-red-200 font-mono">
                            {user.uid}
                          </code>{' '}
                          (verified at <code className="font-mono">admins/{user.uid}</code>)
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSyncGeneration((n) => n + 1)}
                      className="inline-flex items-center gap-1.5 h-8 rounded-lg bg-white border border-red-200 px-3 text-[12.5px] font-semibold text-red-800 hover:bg-red-100 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retry Sync</span>
                    </button>
                    {actionError && (
                      <button
                        type="button"
                        onClick={() => setActionError('')}
                        aria-label="Dismiss error"
                        className="w-8 h-8 rounded-lg border border-red-200 bg-white flex items-center justify-center text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'dashboard' && (
              <DashboardHome
                totalEnquiries={totalEnquiriesCount}
                projectsCount={projects.length}
                servicesCount={services.length}
                testimonialsCount={testimonials.length}
                enquiries={enquiries}
                loadingData={loadingData}
                enquiriesError={collectionErrors.enquiries}
                onNavigate={handleSelectTab}
                onViewEnquiry={setSelectedEnquiry}
              />
            )}

            {activeTab === 'enquiries' && (
              <EnquiriesPage
                enquiries={enquiries}
                onViewEnquiry={setSelectedEnquiry}
                onStatusChange={handleEnquiryStatusChange}
                onDeleteEnquiry={handleDeleteEnquiry}
              />
            )}

            {activeTab === 'brands' && (
              <BrandsPage
                brands={brands}
                loading={collectionLoading.brands}
                error={collectionErrors.brands}
                onSaveBrand={handleSaveBrand}
                onToggleBrand={handleToggleBrand}
                onDeleteBrand={handleDeleteBrand}
                onSeedDefaultBrands={handleSeedDefaultBrands}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsPage
                projects={projects}
                loading={collectionLoading.projects}
                error={collectionErrors.projects}
                onSaveProject={handleSaveProject}
                onToggleFeatured={handleToggleProjectFeatured}
                onDeleteProject={handleDeleteProject}
                onSeedDefaultProjects={handleSeedDefaultProjects}
              />
            )}

            {activeTab === 'services' && (
              <ServicesPage
                services={services}
                onSaveService={handleSaveService}
                onToggleService={handleToggleService}
                onDeleteService={handleDeleteService}
              />
            )}

            {activeTab === 'testimonials' && (
              <TestimonialsPage
                testimonials={testimonials}
                onSaveTestimonial={handleSaveTestimonial}
                onToggleFeatured={handleToggleFeatured}
                onDeleteTestimonial={handleDeleteTestimonial}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsPage
                settings={settings}
                onSaveSettings={handleSaveSettings}
                onSeedInitialContent={handleSeedInitialContent}
              />
            )}
          </div>
        </main>
      </div>

      {/* Enquiry Details Modal */}
      {selectedEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B3A]/40 p-4"
          onClick={() => setSelectedEnquiry(null)}
        >
          <div
            className="w-full max-w-[500px] rounded-[16px] bg-white border border-[#E5E9F0] p-6 shadow-xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold ${getServicePillStyle(
                    selectedEnquiry.service,
                  )}`}
                >
                  {selectedEnquiry.service}
                </span>
                <h3 id="enquiry-detail-title" className="mt-2.5 text-[20px] font-bold text-[#101B3A]">
                  {selectedEnquiry.fullName || selectedEnquiry.name}
                </h3>
                <p className="text-[13px] text-[#64748B]">
                  {selectedEnquiry.email} • {selectedEnquiry.phone}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close enquiry details"
                onClick={() => setSelectedEnquiry(null)}
                className="w-8 h-8 rounded-lg border border-[#E5E9F0] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 rounded-[12px] bg-[#F8FAFC] border border-[#EAECEF] p-4 text-[14px] leading-[1.6] text-[#334155]">
              {selectedEnquiry.details || selectedEnquiry.message}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-[13px]">
              <div>
                <span className="text-[#64748B]">Date:</span>{' '}
                <span className="font-semibold text-[#101B3A]">{selectedEnquiry.date}</span>
              </div>
              <div>
                <span className="text-[#64748B]">Budget:</span>{' '}
                <span className="font-semibold text-[#101B3A]">{selectedEnquiry.budget || '—'}</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <label htmlFor="modal-status" className="text-[13px] font-medium text-[#64748B]">
                  Status:
                </label>
                <select
                  id="modal-status"
                  value={selectedEnquiry.status || 'New'}
                  onChange={(e) => handleEnquiryStatusChange(selectedEnquiry.id, e.target.value)}
                  className="rounded-lg border border-[#E5E9F0] px-2.5 py-1.5 text-[13px] font-semibold text-[#101B3A] focus:outline-none focus:border-[#075BFF]"
                >
                  {ENQUIRY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="h-[36px] rounded-[10px] bg-[#075BFF] hover:bg-[#004AE0] px-4 text-[13px] font-semibold text-white cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
