import React, { useState, useEffect, useMemo } from 'react';
import {
  Layers,
  Smartphone,
  Monitor,
  ArrowUpRight,
  Search,
  MapPin,
  ShoppingBag,
  Sparkles,
  ExternalLink,
  X,
} from 'lucide-react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import webzenoLogo from '../assets/webzeno-logo.png';
import { db } from '../lib/firebase';
import { SectionWaves } from './SectionPrimitives';
import { INITIAL_PROJECTS } from './admin/adminData';

function SabjiHubPreview() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#063B1E] via-[#0B5A2C] to-[#032413] overflow-hidden flex items-end justify-center pt-5 px-4 select-none">
      {/* Soft emerald ambient glow */}
      <div className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#22C55E]/25 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-8 left-4 w-36 h-36 rounded-full bg-[#84CC16]/15 blur-2xl" />

      {/* Secondary angled phone behind right */}
      <div className="relative z-10 w-[44%] h-[82%] -mr-10 translate-y-2 rotate-[8deg] rounded-t-[20px] bg-[#0F172A] p-[5px] shadow-2xl border border-white/15">
        <div className="w-full h-full rounded-t-[15px] bg-white overflow-hidden p-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[7px] font-bold text-[#0F172A]">
            <span>Categories</span>
            <span className="text-[#16A34A]">View all</span>
          </div>
          <div className="rounded-lg bg-[#F0FDF4] border border-[#DCFCE7] p-2 flex flex-col items-center">
            <div className="w-9 h-7 rounded-md bg-gradient-to-br from-[#EF4444] to-[#DC2626] opacity-90 flex items-center justify-center text-[7px] font-bold text-white">
              Tomato
            </div>
            <span className="text-[7px] font-semibold text-[#1E293B] mt-1">Fresh Tomatoes</span>
          </div>
          <div className="rounded-lg bg-[#FEFCE8] border border-[#FEF08A] p-2 flex flex-col items-center">
            <div className="w-9 h-7 rounded-md bg-gradient-to-br from-[#FACC15] to-[#EAB308] opacity-90 flex items-center justify-center text-[7px] font-bold text-[#422006]">
              Mango
            </div>
            <span className="text-[7px] font-semibold text-[#1E293B] mt-1">Seasonal Fruits</span>
          </div>
        </div>
      </div>

      {/* Primary angled phone front left */}
      <div className="relative z-20 w-[56%] h-[92%] -translate-x-4 translate-y-1 -rotate-[4deg] rounded-t-[24px] bg-[#0F172A] p-[6px] shadow-[0_20px_40px_rgba(0,0,0,0.45)] border border-white/20">
        {/* Notch */}
        <div className="mx-auto w-12 h-2.5 rounded-full bg-[#0F172A] absolute top-2 left-1/2 -translate-x-1/2 z-30" />
        <div className="w-full h-full rounded-t-[18px] bg-[#F8FAFC] overflow-hidden px-3 pt-4 pb-2 flex flex-col gap-2">
          {/* App Header */}
          <div className="flex items-center justify-center gap-1">
            <span className="w-3.5 h-3.5 rounded-full bg-[#16A34A] inline-flex items-center justify-center text-[7px] font-bold text-white">
              S
            </span>
            <span className="text-[10px] font-extrabold tracking-tight text-[#15803D]">
              Sabji<span className="text-[#22C55E]">Hub</span>
            </span>
          </div>

          <div className="flex items-center gap-1 text-[7.5px] font-semibold text-[#334155]">
            <MapPin className="w-2.5 h-2.5 text-[#16A34A]" />
            <span>Islampur</span>
          </div>

          {/* Search bar */}
          <div className="rounded-md bg-white border border-[#E2E8F0] px-2 py-1 flex items-center gap-1 text-[7px] text-[#94A3B8]">
            <Search className="w-2.5 h-2.5 shrink-0" />
            <span className="truncate">Search vegetables, fruits...</span>
          </div>

          {/* Green Hero Promo Card */}
          <div className="rounded-lg bg-gradient-to-r from-[#15803D] to-[#22C55E] p-2.5 text-left text-white shadow-sm">
            <div className="text-[8.5px] font-extrabold leading-tight">
              Fresh Vegetables &amp; Fruits
            </div>
            <div className="text-[6.5px] text-white/90 mt-0.5 leading-tight">
              Delivered at Your Doorstep
            </div>
          </div>

          {/* Category Icons Row */}
          <div className="grid grid-cols-3 gap-1.5 pt-0.5">
            {[
              { label: 'Vegetables', bg: 'bg-[#DCFCE7]', dot: 'bg-[#16A34A]' },
              { label: 'Fruits', bg: 'bg-[#FEE2E2]', dot: 'bg-[#EF4444]' },
              { label: 'Offers', bg: 'bg-[#FEF3C7]', dot: 'bg-[#F59E0B]' },
            ].map((item) => (
              <div key={item.label} className="rounded-md bg-white border border-[#E2E8F0] py-1.5 flex flex-col items-center">
                <span className={`w-4 h-4 rounded-full ${item.bg} flex items-center justify-center`}>
                  <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                </span>
                <span className="text-[6.5px] font-semibold text-[#334155] mt-1">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function WebZenoPreview() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#3B0764] overflow-hidden flex items-end justify-center pt-6 px-4 select-none">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-8 left-1/4 w-40 h-40 rounded-full bg-[#155EEF]/30 blur-2xl" />
      <div className="pointer-events-none absolute bottom-0 right-4 w-36 h-36 rounded-full bg-[#7C3AED]/30 blur-2xl" />

      {/* Laptop Mockup showing actual WebZeno Website */}
      <div className="relative z-10 w-[88%] flex flex-col items-center translate-y-0.5">
        {/* Screen Bezel */}
        <div className="w-full rounded-t-[12px] bg-[#0B1120] border-[3px] border-[#334155] p-1.5 shadow-[0_18px_36px_rgba(0,0,0,0.45)]">
          <div className="w-full aspect-[16/10] rounded-[7px] bg-gradient-to-br from-[#09122C] via-[#0E1E4A] to-[#08153A] relative overflow-hidden p-3 flex flex-col justify-between text-left">
            {/* Blue wave inside screen */}
            <div className="pointer-events-none absolute -bottom-6 -right-6 w-36 h-36 rounded-full bg-gradient-to-tr from-[#155EEF]/60 to-[#38BDF8]/30 blur-xl" />

            {/* Top mini navbar */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="inline-flex items-center gap-1 rounded bg-white/95 px-1.5 py-0.5">
                <img src={webzenoLogo} alt="WebZeno" className="h-3 w-auto object-contain" />
              </div>
              <div className="flex items-center gap-2 text-[6px] text-white/75">
                <span>Home</span>
                <span>Services</span>
                <span>Projects</span>
                <span className="rounded-full bg-[#155EEF] px-1.5 py-0.5 text-white font-semibold">
                  Get a Quote
                </span>
              </div>
            </div>

            {/* Hero inside laptop */}
            <div className="relative z-10 my-auto max-w-[78%]">
              <div className="text-[11px] sm:text-[12px] font-extrabold leading-[1.15] text-white">
                Build, Launch &amp; Grow Your Business with{' '}
                <span className="text-[#38BDF8]">WebZeno</span>
              </div>
              <div className="text-[6.5px] text-slate-300 mt-1 leading-snug">
                Websites, mobile apps and digital solutions for modern businesses.
              </div>
              <div className="mt-2 inline-flex items-center rounded-full bg-[#155EEF] px-2.5 py-1 text-[6.5px] font-semibold text-white">
                Get Started →
              </div>
            </div>
          </div>
        </div>

        {/* Laptop Base */}
        <div className="w-[108%] h-2.5 rounded-b-lg bg-gradient-to-b from-[#CBD5E1] to-[#94A3B8] shadow-md flex items-start justify-center">
          <div className="w-12 h-1 rounded-b bg-[#64748B]/60" />
        </div>
      </div>
    </div>
  );
}

function ZemiGoPreview() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#071330] via-[#0D255E] to-[#051B47] overflow-hidden flex items-end justify-center pt-5 px-4 select-none">
      {/* Ambient blue glow */}
      <div className="pointer-events-none absolute -top-8 right-6 w-40 h-40 rounded-full bg-[#2563EB]/35 blur-2xl" />

      {/* Secondary angled phone behind right */}
      <div className="relative z-10 w-[44%] h-[82%] -mr-10 translate-y-2 rotate-[8deg] rounded-t-[20px] bg-[#0F172A] p-[5px] shadow-2xl border border-white/15">
        <div className="w-full h-full rounded-t-[15px] bg-white overflow-hidden p-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[7px] font-bold text-[#0F172A]">
            <span>Trending</span>
            <span className="text-[#155EEF]">Sellers</span>
          </div>
          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-2 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-[#1E293B] flex items-center justify-center text-[7px] font-bold text-white">
              Audio
            </div>
            <span className="text-[7px] font-semibold text-[#1E293B] mt-1">Headphones</span>
          </div>
          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-2 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-[#7C2D12] flex items-center justify-center text-[7px] font-bold text-white">
              Watch
            </div>
            <span className="text-[7px] font-semibold text-[#1E293B] mt-1">Smart Watch</span>
          </div>
        </div>
      </div>

      {/* Primary angled phone front left */}
      <div className="relative z-20 w-[56%] h-[92%] -translate-x-4 translate-y-1 -rotate-[4deg] rounded-t-[24px] bg-[#0F172A] p-[6px] shadow-[0_20px_40px_rgba(0,0,0,0.45)] border border-white/20">
        <div className="mx-auto w-12 h-2.5 rounded-full bg-[#0F172A] absolute top-2 left-1/2 -translate-x-1/2 z-30" />
        <div className="w-full h-full rounded-t-[18px] bg-[#F8FAFC] overflow-hidden px-3 pt-4 pb-2 flex flex-col gap-2.5">
          {/* App Header */}
          <div className="flex items-center justify-center gap-1.5 pt-0.5">
            <span className="w-4 h-4 rounded-md bg-[#155EEF] inline-flex items-center justify-center text-[8px] font-bold text-white">
              Z
            </span>
            <span className="text-[11px] font-extrabold tracking-tight text-[#101B3A]">
              ZemiGo
            </span>
          </div>

          {/* Search bar */}
          <div className="rounded-md bg-white border border-[#E2E8F0] px-2 py-1.5 flex items-center gap-1 text-[7px] text-[#94A3B8]">
            <Search className="w-2.5 h-2.5 shrink-0" />
            <span className="truncate">Search for products...</span>
          </div>

          {/* Category Icons */}
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {[
              { label: 'Electronics', bg: 'bg-[#EEF2FF]', text: 'text-[#4338CA]' },
              { label: 'Fashion', bg: 'bg-[#FEE2E2]', text: 'text-[#DC2626]' },
              { label: 'Grocery', bg: 'bg-[#F3E8FF]', text: 'text-[#7C3AED]' },
            ].map((cat) => (
              <div key={cat.label} className="rounded-lg bg-white border border-[#E2E8F0] py-2 px-1 flex flex-col items-center">
                <span className={`w-6 h-6 rounded-full ${cat.bg} flex items-center justify-center`}>
                  <ShoppingBag className={`w-3 h-3 ${cat.text}`} />
                </span>
                <span className="text-[6.5px] font-semibold text-[#334155] mt-1.5">{cat.label}</span>
              </div>
            ))}
          </div>

          {/* Multi-vendor highlight bar */}
          <div className="mt-auto rounded-lg bg-[#EFF4FF] border border-[#DCE8FE] px-2 py-1.5 flex items-center justify-between text-[7px]">
            <span className="font-bold text-[#101B3A]">Multi-Seller Store</span>
            <span className="font-semibold text-[#155EEF]">Shop →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const PREVIEW_COMPONENTS = {
  sabjihub: SabjiHubPreview,
  webzeno: WebZenoPreview,
  zemigo: ZemiGoPreview,
};

function getCategoryIcon(category = '') {
  const lower = category.toLowerCase();
  if (lower.includes('mobile') || lower.includes('app')) {
    return Smartphone;
  }
  return Monitor;
}

function normalizeScreenshotsList(raw = []) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (typeof item === 'string' && item.trim()) return item.trim();
      if (item && typeof item === 'object' && item.url) return item.url;
      return null;
    })
    .filter(Boolean);
}

function DefaultProjectCover({ title, category }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0B1739] via-[#102A6B] to-[#075BFF] flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15 blur-2xl" />
      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#93C5FD]">
        {category || 'Digital Product'}
      </div>
      <div className="mt-2 text-[22px] sm:text-[24px] font-extrabold tracking-[-0.02em] text-white">
        {title}
      </div>
    </div>
  );
}

function ProjectCover({ project }) {
  if (project.coverImageUrl) {
    return (
      <img
        src={project.coverImageUrl}
        alt={project.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
      />
    );
  }
  const key = (project.previewKey || project.title || '').toLowerCase().trim();
  const PresetPreview = PREVIEW_COMPONENTS[key];
  if (PresetPreview) {
    return <PresetPreview />;
  }
  return <DefaultProjectCover title={project.title} category={project.category} />;
}

const FALLBACK_PROJECTS = INITIAL_PROJECTS.filter((p) => p.featured === true);

export default function FeaturedProjectsSection() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [hasSyncedDb, setHasSyncedDb] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  useEffect(() => {
    if (!db) return undefined;

    const unsubscribe = onSnapshot(
      query(collection(db, 'projects'), where('status', '==', 'Published')),
      (snapshot) => {
        const docs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setProjects(docs);
        setHasSyncedDb(true);
      },
      () => {
        setProjects(FALLBACK_PROJECTS);
        setHasSyncedDb(false);
      },
    );

    return () => unsubscribe();
  }, []);

  const visibleProjects = useMemo(() => {
    if (!hasSyncedDb) {
      return FALLBACK_PROJECTS;
    }

    // Legacy compatibility: if Firestore projects were seeded without any `featured` flag yet, keep fallback showcase
    const hasFeaturedSchema = projects.some((p) => Object.prototype.hasOwnProperty.call(p, 'featured'));
    if (!hasFeaturedSchema) {
      return FALLBACK_PROJECTS;
    }

    return [...projects]
      .filter((p) => p.status === 'Published' && p.featured === true)
      .sort((a, b) => Number(a.order ?? 999) - Number(b.order ?? 999));
  }, [projects, hasSyncedDb]);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveGalleryIdx(0);
  };

  const selectedGalleryImages = useMemo(() => {
    if (!selectedProject) return [];
    const list = [];
    if (selectedProject.coverImageUrl) {
      list.push(selectedProject.coverImageUrl);
    }
    const shots = normalizeScreenshotsList(selectedProject.screenshots);
    shots.forEach((url) => {
      if (!list.includes(url)) list.push(url);
    });
    return list;
  }, [selectedProject]);

  if (hasSyncedDb && visibleProjects.length === 0) {
    return null;
  }

  return (
    <section
      id="projects"
      className="relative w-full bg-white py-12 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative Lines + Badge */}
        <div className="flex items-center justify-center gap-3.5 sm:gap-5 mb-4">
          <span aria-hidden="true" className="h-px w-10 sm:w-20 bg-[#CBD5E1]" />
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] border border-[#DCE8FE] px-4 py-1.5">
            <Layers className="w-4 h-4 text-[#155EEF] shrink-0" strokeWidth={2} />
            <span className="text-[13px] sm:text-[13.5px] font-semibold text-[#101B3A]">
              Featured Projects
            </span>
          </div>
          <span aria-hidden="true" className="h-px w-10 sm:w-20 bg-[#CBD5E1]" />
        </div>

        {/* Heading */}
        <h2 className="mx-auto max-w-[780px] text-[28px] sm:text-[38px] lg:text-[44px] font-extrabold tracking-[-0.028em] leading-[1.18] text-[#101B3A]">
          Our Featured <span className="text-[#155EEF]">Projects</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-2.5 text-[14.5px] sm:text-[16.5px] text-[#475467] max-w-[640px] mx-auto px-2 sm:px-0">
          A showcase of real products we&apos;ve built for businesses and startups.
        </p>

        {/* Project Cards: 3 Columns Desktop, 2 Columns Tablet, 1 Column Mobile */}
        <div className="mt-9 sm:mt-11 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => {
            const { id, title, category, description, tags = [] } = project;
            const CategoryIcon = getCategoryIcon(category);
            return (
              <article
                key={id || title}
                className="group rounded-[20px] bg-white border border-[#E5EEFC] p-3.5 sm:p-4 flex flex-col text-left shadow-[0_12px_32px_-10px_rgba(16,27,58,0.08),0_2px_8px_-2px_rgba(21,94,239,0.04)] hover:border-[#BFD6FF] hover:-translate-y-1 hover:shadow-[0_18px_40px_-10px_rgba(21,94,239,0.14)] transition-all duration-200"
              >
                {/* Preview Container with Consistent Aspect Ratio */}
                <div
                  onClick={() => openProjectModal(project)}
                  className="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden cursor-pointer"
                >
                  {/* Top-Left Category Badge */}
                  <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[11.5px] font-semibold text-white shadow-sm">
                    <CategoryIcon className="w-3.5 h-3.5 text-white/90" strokeWidth={2} />
                    <span>{category || 'Website'}</span>
                  </div>

                  <ProjectCover project={project} />
                </div>

                {/* Card Details */}
                <div className="px-1.5 pt-4 pb-1 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[19px] sm:text-[20px] font-bold tracking-[-0.015em] text-[#101B3A]">
                        {title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => openProjectModal(project)}
                        aria-label={`View ${title} details`}
                        className="w-8 h-8 rounded-[8px] bg-[#EEF4FF] text-[#155EEF] flex items-center justify-center shrink-0 hover:bg-[#155EEF] hover:text-white transition-colors duration-200 cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
                      </button>
                    </div>

                    {description && (
                      <p className="mt-1.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#5B677E]">
                        {description}
                      </p>
                    )}
                  </div>

                  {/* Tags */}
                  {Array.isArray(tags) && tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#EFF4FF] border border-[#DCE8FE] px-3 py-1 text-[11.5px] sm:text-[12px] font-medium text-[#1E40AF]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Centered CTA with Flanking Decorative Lines */}
        <div className="mt-10 sm:mt-12 flex items-center justify-center gap-4 sm:gap-6">
          <span aria-hidden="true" className="hidden sm:block h-px flex-1 max-w-[200px] bg-[#E2E8F0]" />
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F172A] hover:bg-[#1E293B] px-7 py-3 text-[14.5px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(15,23,42,0.35)] hover:-translate-y-0.5 transition-all duration-200 group"
          >
            <span>View All Projects</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.2}
            />
          </a>
          <span aria-hidden="true" className="hidden sm:block h-px flex-1 max-w-[200px] bg-[#E2E8F0]" />
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B3A]/45 backdrop-blur-[2px] p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-white border border-[#E2ECFF] p-6 shadow-[0_24px_54px_-12px_rgba(16,27,58,0.24)] text-left my-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] border border-[#DCE8FE] px-3 py-1 text-[12px] font-semibold text-[#155EEF]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {selectedProject.category || 'Project'}
                </span>
                <h4 id="project-modal-title" className="mt-2.5 text-[22px] font-bold text-[#101B3A]">
                  {selectedProject.title}
                </h4>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="w-8 h-8 rounded-lg border border-[#E2ECFF] flex items-center justify-center text-[#475467] hover:text-[#101B3A] hover:bg-[#F5F8FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cover & Gallery Showcase */}
            {selectedGalleryImages.length > 0 && (
              <div className="mt-4">
                <div className="w-full aspect-[16/10] rounded-[14px] overflow-hidden border border-[#E5EEFC] bg-[#F8FAFC]">
                  <img
                    src={selectedGalleryImages[activeGalleryIdx] || selectedGalleryImages[0]}
                    alt={`${selectedProject.title} showcase`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedGalleryImages.length > 1 && (
                  <div className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-1">
                    {selectedGalleryImages.map((imgUrl, idx) => (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setActiveGalleryIdx(idx)}
                        className={`w-16 h-11 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                          activeGalleryIdx === idx
                            ? 'border-[#075BFF] ring-2 ring-[#075BFF]/20'
                            : 'border-[#E2E8F0] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {selectedProject.description && (
              <p className="mt-3.5 text-[14.5px] leading-[1.6] text-[#475467]">
                {selectedProject.description}
              </p>
            )}

            {Array.isArray(selectedProject.highlights) && selectedProject.highlights.length > 0 && (
              <ul className="mt-4 space-y-2 text-[13.5px] text-[#334155]">
                {selectedProject.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#155EEF] mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {Array.isArray(selectedProject.tags) && selectedProject.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#EFF4FF] border border-[#DCE8FE] px-3 py-1 text-[12px] font-medium text-[#1E40AF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE8FE] bg-[#F8FAFF] hover:bg-[#EEF4FF] px-5 py-2.5 text-[13.5px] font-semibold text-[#155EEF] transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 rounded-full bg-[#155EEF] hover:bg-[#104CD4] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors"
              >
                <span>Build Something Similar</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      <SectionWaves />
    </section>
  );
}
