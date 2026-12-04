import React, { useState, useMemo, useEffect } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Upload,
  ExternalLink,
  Loader2,
  Images,
  Star,
  Sparkles,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';
import { uploadImageToStorage, deleteStorageAsset, validateImageFile } from '../../lib/storageUpload';
import ConfirmDeleteModal from './ConfirmDeleteModal';

const EMPTY_FORM = {
  title: '',
  category: 'Mobile App',
  client: '',
  status: 'Published',
  featured: true,
  order: 1,
  liveUrl: '',
  description: '',
  tagsText: '',
  highlightsText: '',
  coverImageUrl: '',
  coverStoragePath: '',
  previewKey: '',
  screenshots: [],
};

function normalizeScreenshots(raw = []) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (typeof item === 'string' && item.trim()) {
        return { url: item.trim(), storagePath: '' };
      }
      if (item && typeof item === 'object' && item.url) {
        return { url: item.url, storagePath: item.storagePath || '' };
      }
      return null;
    })
    .filter(Boolean);
}

export default function ProjectsPage({
  projects,
  loading = false,
  error = '',
  onSaveProject,
  onToggleFeatured,
  onDeleteProject,
  onSeedDefaultProjects,
}) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [pendingCoverFile, setPendingCoverFile] = useState(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState('');
  const [pendingGalleryFiles, setPendingGalleryFiles] = useState([]);

  const [saving, setSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);
  const [seeding, setSeeding] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    return () => {
      if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
      pendingGalleryFiles.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, [coverPreviewUrl, pendingGalleryFiles]);

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => Number(a.order ?? 999) - Number(b.order ?? 999));
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedProjects.filter((p) => {
      const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesQuery =
        !q ||
        (p.title || '').toLowerCase().includes(q) ||
        (p.client || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [sortedProjects, query, categoryFilter]);

  const clearPendingMedia = () => {
    if (coverPreviewUrl) {
      URL.revokeObjectURL(coverPreviewUrl);
      setCoverPreviewUrl('');
    }
    setPendingCoverFile(null);
    pendingGalleryFiles.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setPendingGalleryFiles([]);
  };

  const openNew = () => {
    clearPendingMedia();
    setFormError('');
    setEditing('new');
    setForm({
      ...EMPTY_FORM,
      order: projects.length + 1,
    });
  };

  const openEdit = (project) => {
    clearPendingMedia();
    setFormError('');
    setEditing(project);
    setForm({
      title: project.title || '',
      category: project.category || 'Website',
      client: project.client || '',
      status: project.status || 'Published',
      featured: project.featured === true,
      order: Number(project.order ?? 1),
      liveUrl: project.liveUrl || '',
      description: project.description || '',
      tagsText: Array.isArray(project.tags) ? project.tags.join(', ') : '',
      highlightsText: Array.isArray(project.highlights) ? project.highlights.join('\n') : '',
      coverImageUrl: project.coverImageUrl || '',
      coverStoragePath: project.coverStoragePath || '',
      previewKey: project.previewKey || '',
      screenshots: normalizeScreenshots(project.screenshots),
    });
  };

  const closeModal = () => {
    if (saving) return;
    clearPendingMedia();
    setEditing(null);
    setFormError('');
  };

  const handleCoverSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setFormError(err);
      return;
    }
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setFormError('');
    setPendingCoverFile(file);
    setCoverPreviewUrl(URL.createObjectURL(file));
  };

  const handleGallerySelect = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const validEntries = [];
    for (const file of files) {
      const err = validateImageFile(file);
      if (err) {
        setFormError(`${file.name}: ${err}`);
        return;
      }
      validEntries.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setFormError('');
    setPendingGalleryFiles((prev) => [...prev, ...validEntries]);
    e.target.value = '';
  };

  const removeExistingScreenshot = (idx) => {
    setForm((prev) => ({
      ...prev,
      screenshots: prev.screenshots.filter((_, i) => i !== idx),
    }));
  };

  const removePendingScreenshot = (id) => {
    setPendingGalleryFiles((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormError('Project name is required.');
      return;
    }

    setSaving(true);
    setUploadProgress(null);
    setFormError('');
    setSuccessMessage('');
    try {
      let nextCoverUrl = form.coverImageUrl;
      let nextCoverStoragePath = form.coverStoragePath;
      const oldCoverPath = editing && editing !== 'new' ? editing.coverStoragePath || '' : '';

      const totalUploads = (pendingCoverFile ? 1 : 0) + pendingGalleryFiles.length;
      let completedUploads = 0;
      const updateOverallProgress = (currentPct) => {
        if (totalUploads <= 0) return;
        const overall = Math.round(((completedUploads * 100 + currentPct) / (totalUploads * 100)) * 100);
        setUploadProgress(overall);
      };

      if (pendingCoverFile) {
        const uploadedCover = await uploadImageToStorage(
          pendingCoverFile,
          'projects/covers',
          updateOverallProgress,
        );
        if (!uploadedCover?.url) {
          throw new Error('Project cover upload did not return a valid download URL.');
        }
        completedUploads += 1;
        nextCoverUrl = uploadedCover.url;
        nextCoverStoragePath = uploadedCover.storagePath;
      }

      const uploadedGallery = [];
      for (const item of pendingGalleryFiles) {
        const uploadedShot = await uploadImageToStorage(
          item.file,
          'projects/screenshots',
          updateOverallProgress,
        );
        if (!uploadedShot?.url) {
          throw new Error('Screenshot upload did not return a valid download URL.');
        }
        completedUploads += 1;
        uploadedGallery.push(uploadedShot);
      }
      const nextScreenshots = [...form.screenshots, ...uploadedGallery];

      const oldScreenshots =
        editing && editing !== 'new' ? normalizeScreenshots(editing.screenshots) : [];
      const retainedPaths = new Set(nextScreenshots.map((s) => s.storagePath).filter(Boolean));
      const removedPaths = oldScreenshots
        .map((s) => s.storagePath)
        .filter((p) => p && !retainedPaths.has(p));

      const parsedTags = form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const parsedHighlights = form.highlightsText
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean);

      await onSaveProject(
        {
          title: form.title.trim(),
          category: form.category,
          client: form.client.trim() || 'WebZeno Client',
          status: form.status,
          featured: Boolean(form.featured),
          order: Math.max(1, Number(form.order) || 1),
          liveUrl: form.liveUrl.trim(),
          description: form.description.trim(),
          tags: parsedTags,
          highlights: parsedHighlights,
          coverImageUrl: nextCoverUrl,
          coverStoragePath: nextCoverStoragePath,
          previewKey: form.previewKey || '',
          screenshots: nextScreenshots,
          date:
            editing && editing !== 'new' && editing.date
              ? editing.date
              : new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        },
        editing === 'new' ? null : editing.id,
      );

      if (oldCoverPath && oldCoverPath !== nextCoverStoragePath) {
        await deleteStorageAsset(oldCoverPath);
      }
      await Promise.all(removedPaths.map((p) => deleteStorageAsset(p)));

      clearPendingMedia();
      setEditing(null);
      setSuccessMessage(`Project "${form.title.trim()}" saved to Firestore.`);
      setTimeout(() => setSuccessMessage(''), 4500);
    } catch (err) {
      setFormError(err?.message || 'Unable to save project. Check Firebase Storage and Firestore rules.');
    } finally {
      setSaving(false);
      setUploadProgress(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await onDeleteProject(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await onSeedDefaultProjects();
    } finally {
      setSeeding(false);
    }
  };

  const activeCoverPreview = coverPreviewUrl || form.coverImageUrl;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#101B3A]">
            Projects Management
          </h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Upload cover images, screenshot galleries, tags, and manage featured homepage projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!loading && !error && projects.length === 0 && (
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeed}
              className="inline-flex items-center justify-center gap-2 h-[40px] rounded-[10px] border border-[#DCE8FE] bg-[#EEF4FF] hover:bg-[#DCEBFF] px-4 text-[13.5px] font-semibold text-[#075BFF] transition-colors cursor-pointer disabled:opacity-60"
            >
              {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>Load Default Projects</span>
            </button>
          )}
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center justify-center gap-2 h-[40px] rounded-[10px] bg-[#075BFF] hover:bg-[#004AE0] px-4 text-[13.5px] font-semibold text-white transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Success Banner */}
      {successMessage && (
        <div
          role="status"
          className="mt-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-3 flex items-center justify-between gap-3 text-[13.5px] text-[#065F46]"
        >
          <span className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
            <span>{successMessage}</span>
          </span>
          <button
            type="button"
            onClick={() => setSuccessMessage('')}
            className="text-[#065F46] hover:text-[#047857] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-[300px]">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full h-[40px] rounded-[10px] bg-white border border-[#E5E9F0] pl-10 pr-3.5 text-[13.5px] text-[#101B3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#075BFF]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Mobile App', 'Website', 'SaaS', 'E-commerce'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`h-[34px] rounded-lg px-3.5 text-[13px] font-medium transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#EBF2FF] text-[#075BFF] font-semibold'
                  : 'bg-white border border-[#E5E9F0] text-[#475569] hover:text-[#101B3A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Table */}
      <div className="mt-5 rounded-[14px] bg-white border border-[#E5E9F0] shadow-[0_2px_10px_rgba(16,27,58,0.03)] overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[840px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#F1F5F9] text-[12.5px] font-semibold text-[#475569]">
                <th className="py-3.5 pl-5 sm:pl-6 pr-3 w-16">Order</th>
                <th className="py-3.5 px-3 w-28">Cover</th>
                <th className="py-3.5 px-3">Project</th>
                <th className="py-3.5 px-3">Category &amp; Tags</th>
                <th className="py-3.5 px-3">Homepage</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 pl-3 pr-5 sm:pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] text-[13.5px] text-[#101B3A]">
              {filtered.map((project, idx) => {
                const screenshotCount = Array.isArray(project.screenshots)
                  ? project.screenshots.length
                  : 0;
                const isFeatured = project.featured === true;
                return (
                  <tr key={project.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3.5 pl-5 sm:pl-6 pr-3">
                      <span className="inline-flex items-center justify-center min-w-[28px] h-7 rounded-lg bg-[#F1F5F9] px-2 text-[12.5px] font-bold text-[#101B3A]">
                        {project.order ?? idx + 1}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="w-20 h-12 rounded-[8px] bg-[#F8FAFC] border border-[#E5E9F0] overflow-hidden flex items-center justify-center">
                        {project.coverImageUrl ? (
                          <img
                            src={project.coverImageUrl}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-[11px] font-semibold text-[#64748B]">
                            {project.previewKey ? 'Preset' : 'No Cover'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 max-w-[240px]">
                      <div className="flex items-center gap-1.5 font-semibold text-[#101B3A]">
                        <span className="truncate">{project.title}</span>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title}`}
                            className="text-[#075BFF] hover:text-[#0044CC] shrink-0"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <div className="text-[12px] text-[#64748B] truncate mt-0.5">
                        {project.description || project.client}
                      </div>
                      {screenshotCount > 0 && (
                        <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#075BFF]">
                          <Images className="w-3 h-3" />
                          <span>{screenshotCount} gallery image{screenshotCount > 1 ? 's' : ''}</span>
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="inline-flex items-center rounded-full bg-[#EEF4FF] px-3 py-0.5 text-[11.5px] font-semibold text-[#075BFF]">
                        {project.category}
                      </span>
                      {Array.isArray(project.tags) && project.tags.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1 max-w-[210px]">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-[#F1F5F9] px-1.5 py-0.5 text-[11px] text-[#475569]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <button
                        type="button"
                        onClick={() => onToggleFeatured && onToggleFeatured(project.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                          isFeatured
                            ? 'bg-[#FEF3C7] text-[#B45309] hover:bg-[#FDE68A]'
                            : 'bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0]'
                        }`}
                      >
                        <Star className={`w-3 h-3 ${isFeatured ? 'fill-[#D97706] text-[#D97706]' : ''}`} />
                        <span>{isFeatured ? 'Featured' : 'Hidden'}</span>
                      </button>
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                          project.status === 'Published'
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#F1F5F9] text-[#475569]'
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="py-3.5 pl-3 pr-5 sm:pr-6 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(project)}
                          aria-label={`Edit ${project.title}`}
                          className="inline-flex items-center justify-center w-8 h-7 rounded-full border border-[#E2E8F0] text-[#475569] hover:border-[#075BFF] hover:text-[#075BFF] hover:bg-[#EEF4FF] transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(project)}
                          aria-label={`Delete ${project.title}`}
                          className="inline-flex items-center justify-center w-8 h-7 rounded-full border border-[#E2E8F0] text-[#64748B] hover:border-red-300 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {loading && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#64748B]">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#075BFF]" />
                      <span>Loading projects from Firestore...</span>
                    </span>
                  </td>
                </tr>
              )}
              {!loading && error && (
                <tr>
                  <td colSpan={7} className="py-10 px-6 text-center text-[13.5px] text-red-700">
                    {error}
                  </td>
                </tr>
              )}
              {!loading && !error && filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#64748B]">
                    No projects found. Add a project or load defaults above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Project Modal */}
      {editing !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B3A]/45 p-4 overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-[640px] max-h-[90vh] overflow-y-auto rounded-[18px] bg-white border border-[#E5E9F0] p-6 shadow-xl text-left my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-bold text-[#101B3A]">
                {editing === 'new' ? 'Add Featured Project' : 'Edit Featured Project'}
              </h3>
              <button
                type="button"
                disabled={saving}
                onClick={closeModal}
                className="w-8 h-8 rounded-lg border border-[#E5E9F0] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 rounded-[10px] bg-red-50 border border-red-200 px-3.5 py-2.5 text-[13px] text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Cover Image Upload */}
              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
                  Project Cover Image (16:10 recommended)
                </label>
                <div className="rounded-[12px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-full sm:w-[190px] aspect-[16/10] rounded-[10px] bg-white border border-[#DCE8FE] overflow-hidden flex items-center justify-center shrink-0">
                    {activeCoverPreview ? (
                      <img
                        src={activeCoverPreview}
                        alt="Project cover preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-[#94A3B8] text-[12px]">
                        <ImageIcon className="w-5 h-5 mb-1" />
                        <span>Cover Preview</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 w-full">
                    <label className="inline-flex items-center justify-center gap-2 h-[36px] rounded-[9px] bg-white border border-[#DCE8FE] hover:border-[#075BFF] px-3.5 text-[13px] font-semibold text-[#075BFF] cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{activeCoverPreview ? 'Replace Cover Image' : 'Upload Cover Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCoverSelect}
                        className="sr-only"
                      />
                    </label>
                    {activeCoverPreview && (
                      <button
                        type="button"
                        onClick={() => {
                          if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
                          setCoverPreviewUrl('');
                          setPendingCoverFile(null);
                          setForm((prev) => ({ ...prev, coverImageUrl: '', coverStoragePath: '' }));
                        }}
                        className="ml-2.5 text-[12.5px] font-medium text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                    <p className="mt-1.5 text-[11.5px] text-[#64748B]">
                      PNG, JPG or WebP up to 5 MB. Uploaded to Firebase Storage on save.
                    </p>
                  </div>
                </div>
              </div>

              {/* Project Name & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                    Project Name *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. SabjiHub"
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                    Category Badge
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  >
                    <option value="Mobile App">Mobile App</option>
                    <option value="Website">Website</option>
                    <option value="SaaS">SaaS</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="AI & Automation">AI &amp; Automation</option>
                  </select>
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Concise summary displayed on the Featured Projects card..."
                  className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF] resize-none"
                />
              </div>

              {/* Tags & Live URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                    Tags (comma separated)
                  </label>
                  <input
                    value={form.tagsText}
                    onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                    placeholder="eCommerce, Delivery, Mobile"
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                    Live URL
                  </label>
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                    placeholder="https://example.com"
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
              </div>

              {/* Client, Display Order, Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Client</label>
                  <input
                    value={form.client}
                    onChange={(e) => setForm({ ...form, client: e.target.value })}
                    placeholder="Client name"
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Multiple Screenshots / Gallery Upload */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[12.5px] font-semibold text-[#101B3A]">
                    Project Screenshots / Gallery Images
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#EEF4FF] hover:bg-[#DCEBFF] px-3 py-1.5 text-[12px] font-semibold text-[#075BFF] cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Add Screenshots</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleGallerySelect}
                      className="sr-only"
                    />
                  </label>
                </div>

                {form.screenshots.length > 0 || pendingGalleryFiles.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 p-3 rounded-[12px] border border-[#E5E9F0] bg-[#F8FAFC]">
                    {form.screenshots.map((shot, idx) => (
                      <div
                        key={`${shot.url}-${idx}`}
                        className="relative group aspect-[16/10] rounded-lg overflow-hidden border border-[#DCE8FE] bg-white"
                      >
                        <img
                          src={shot.url}
                          alt={`Screenshot ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeExistingScreenshot(idx)}
                          aria-label="Remove screenshot"
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#101B3A]/80 text-white flex items-center justify-center opacity-90 hover:bg-red-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {pendingGalleryFiles.map((item) => (
                      <div
                        key={item.id}
                        className="relative group aspect-[16/10] rounded-lg overflow-hidden border border-[#075BFF] bg-white"
                      >
                        <img
                          src={item.previewUrl}
                          alt="Pending upload"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removePendingScreenshot(item.id)}
                          aria-label="Remove pending screenshot"
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#101B3A]/80 text-white flex items-center justify-center opacity-90 hover:bg-red-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[12px] border border-dashed border-[#E2E8F0] bg-[#F8FAFC] py-4 px-3 text-center text-[12px] text-[#64748B]">
                    Select one or more screenshots to showcase inside the project details modal.
                  </div>
                )}
              </div>

              {/* Key Highlights */}
              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                  Key Highlights (one bullet per line)
                </label>
                <textarea
                  rows={3}
                  value={form.highlightsText}
                  onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                  placeholder="Fast checkout flow&#10;Real-time order tracking&#10;Mobile-first responsive design"
                  className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13px] focus:outline-none focus:border-[#075BFF]"
                />
              </div>

              {/* Featured Toggle */}
              <label className="flex items-center justify-between rounded-[10px] border border-[#E5E9F0] px-3.5 py-2.5 cursor-pointer">
                <div>
                  <div className="text-[13.5px] font-semibold text-[#101B3A]">
                    Show in Featured Projects
                  </div>
                  <div className="text-[12px] text-[#64748B]">
                    Display this project on the public homepage when Status is Published
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(form.featured)}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="w-4 h-4 accent-[#075BFF]"
                />
              </label>

              {saving && uploadProgress !== null && (
                <div className="rounded-[10px] bg-[#F8FAFF] border border-[#DCE8FE] p-3">
                  <div className="flex items-center justify-between text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
                    <span>Uploading images to Firebase Storage...</span>
                    <span className="text-[#075BFF]">{uploadProgress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#E2ECFF] overflow-hidden">
                    <div
                      className="h-full bg-[#075BFF] transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  disabled={saving}
                  onClick={closeModal}
                  className="h-[38px] rounded-[10px] border border-[#E5E9F0] px-4 text-[13.5px] font-medium text-[#475569] cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 h-[38px] rounded-[10px] bg-[#075BFF] hover:bg-[#004AE0] px-5 text-[13.5px] font-semibold text-white cursor-pointer disabled:opacity-60"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {saving
                      ? uploadProgress !== null && uploadProgress < 100
                        ? `Uploading (${uploadProgress}%)...`
                        : 'Saving to Firestore...'
                      : 'Save Project'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Project"
        message={`Delete "${deleteTarget?.title}"? Its cover image and screenshots will also be removed, and it will no longer appear on the website.`}
        confirmLabel="Delete Project"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
