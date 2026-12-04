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
  Sparkles,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';
import { BrandLogoRenderer } from '../BrandLogos';
import { uploadImageToStorage, deleteStorageAsset, validateImageFile } from '../../lib/storageUpload';
import ConfirmDeleteModal from './ConfirmDeleteModal';

const EMPTY_FORM = {
  name: '',
  websiteUrl: '',
  description: '',
  order: 1,
  active: true,
  logoUrl: '',
  logoStoragePath: '',
  logoKey: '',
};

export default function BrandsPage({
  brands,
  loading = false,
  error = '',
  onSaveBrand,
  onToggleBrand,
  onDeleteBrand,
  onSeedDefaultBrands,
}) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [pendingFile, setPendingFile] = useState(null);
  const [previewObjectUrl, setPreviewObjectUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);
  const [seeding, setSeeding] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    return () => {
      if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
      }
    };
  }, [previewObjectUrl]);

  const sortedBrands = useMemo(() => {
    return [...brands].sort((a, b) => Number(a.order ?? 999) - Number(b.order ?? 999));
  }, [brands]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedBrands.filter((brand) => {
      const isActive = brand.active !== false;
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Active' && isActive) ||
        (statusFilter === 'Hidden' && !isActive);
      const matchesQuery =
        !q ||
        (brand.name || '').toLowerCase().includes(q) ||
        (brand.description || '').toLowerCase().includes(q) ||
        (brand.websiteUrl || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [sortedBrands, query, statusFilter]);

  const clearPendingFile = () => {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
      setPreviewObjectUrl('');
    }
    setPendingFile(null);
  };

  const openNew = () => {
    clearPendingFile();
    setFormError('');
    setEditing('new');
    setForm({
      ...EMPTY_FORM,
      order: brands.length + 1,
    });
  };

  const openEdit = (brand) => {
    clearPendingFile();
    setFormError('');
    setEditing(brand);
    setForm({
      name: brand.name || '',
      websiteUrl: brand.websiteUrl || '',
      description: brand.description || '',
      order: Number(brand.order ?? 1),
      active: brand.active !== false,
      logoUrl: brand.logoUrl || '',
      logoStoragePath: brand.logoStoragePath || '',
      logoKey: brand.logoKey || '',
    });
  };

  const closeModal = () => {
    if (saving) return;
    clearPendingFile();
    setEditing(null);
    setFormError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setFormError(err);
      return;
    }
    clearPendingFile();
    setFormError('');
    setPendingFile(file);
    setPreviewObjectUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormError('Brand name is required.');
      return;
    }

    setSaving(true);
    setUploadProgress(null);
    setFormError('');
    setSuccessMessage('');
    try {
      let nextLogoUrl = form.logoUrl;
      let nextLogoStoragePath = form.logoStoragePath;
      const previousStoragePath =
        editing && editing !== 'new' ? editing.logoStoragePath || '' : '';

      if (pendingFile) {
        const uploaded = await uploadImageToStorage(pendingFile, 'brands', (pct) => {
          setUploadProgress(pct);
        });
        if (!uploaded?.url) {
          throw new Error('Brand logo upload did not return a valid download URL.');
        }
        nextLogoUrl = uploaded.url;
        nextLogoStoragePath = uploaded.storagePath;
      }

      await onSaveBrand(
        {
          name: form.name.trim(),
          websiteUrl: form.websiteUrl.trim(),
          description: form.description.trim(),
          order: Math.max(1, Number(form.order) || 1),
          active: Boolean(form.active),
          logoUrl: nextLogoUrl,
          logoStoragePath: nextLogoStoragePath,
          logoKey: form.logoKey || '',
        },
        editing === 'new' ? null : editing.id,
      );

      if (
        previousStoragePath &&
        previousStoragePath !== nextLogoStoragePath
      ) {
        await deleteStorageAsset(previousStoragePath);
      }

      clearPendingFile();
      setEditing(null);
      setSuccessMessage(
        pendingFile
          ? `Brand "${form.name.trim()}" logo uploaded and saved to Firestore.`
          : `Brand "${form.name.trim()}" saved to Firestore.`,
      );
      setTimeout(() => setSuccessMessage(''), 4500);
    } catch (err) {
      setFormError(err?.message || 'Unable to save brand. Check Firebase Storage and Firestore rules.');
    } finally {
      setSaving(false);
      setUploadProgress(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await onDeleteBrand(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await onSeedDefaultBrands();
    } finally {
      setSeeding(false);
    }
  };

  const previewBrand = {
    name: form.name || 'Brand Preview',
    logoUrl: previewObjectUrl || form.logoUrl,
    logoKey: form.logoKey,
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#101B3A]">
            Brands Management
          </h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Upload partner logos and control which brands appear on the homepage marquee.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!loading && !error && brands.length === 0 && (
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeed}
              className="inline-flex items-center justify-center gap-2 h-[40px] rounded-[10px] border border-[#DCE8FE] bg-[#EEF4FF] hover:bg-[#DCEBFF] px-4 text-[13.5px] font-semibold text-[#075BFF] transition-colors cursor-pointer disabled:opacity-60"
            >
              {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>Load Default 6 Brands</span>
            </button>
          )}
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center justify-center gap-2 h-[40px] rounded-[10px] bg-[#075BFF] hover:bg-[#004AE0] px-4 text-[13.5px] font-semibold text-white transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Brand</span>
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
        <div className="relative w-full sm:max-w-[320px]">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brands, URLs, descriptions..."
            className="w-full h-[40px] rounded-[10px] bg-white border border-[#E5E9F0] pl-10 pr-3.5 text-[13.5px] text-[#101B3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#075BFF]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Active', 'Hidden'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`h-[34px] rounded-lg px-3.5 text-[13px] font-medium transition-colors cursor-pointer ${
                statusFilter === status
                  ? 'bg-[#EBF2FF] text-[#075BFF] font-semibold'
                  : 'bg-white border border-[#E5E9F0] text-[#475569] hover:text-[#101B3A]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Brands Table */}
      <div className="mt-5 rounded-[14px] bg-white border border-[#E5E9F0] shadow-[0_2px_10px_rgba(16,27,58,0.03)] overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[780px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#F1F5F9] text-[12.5px] font-semibold text-[#475569]">
                <th className="py-3.5 pl-5 sm:pl-6 pr-3 w-16">Order</th>
                <th className="py-3.5 px-3 w-44">Logo Preview</th>
                <th className="py-3.5 px-3">Brand</th>
                <th className="py-3.5 px-3">Website</th>
                <th className="py-3.5 px-3">Visibility</th>
                <th className="py-3.5 pl-3 pr-5 sm:pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] text-[13.5px] text-[#101B3A]">
              {filtered.map((brand, idx) => {
                const isActive = brand.active !== false;
                return (
                  <tr key={brand.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3.5 pl-5 sm:pl-6 pr-3">
                      <span className="inline-flex items-center justify-center min-w-[28px] h-7 rounded-lg bg-[#F1F5F9] px-2 text-[12.5px] font-bold text-[#101B3A]">
                        {brand.order ?? idx + 1}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="w-[156px] h-[54px] rounded-[10px] bg-white border border-[#E5EEFC] px-3 flex items-center justify-center overflow-hidden">
                        <div className="scale-[0.72] origin-center flex items-center justify-center">
                          <BrandLogoRenderer brand={brand} imgClassName="max-h-[44px] max-w-[140px]" />
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 max-w-[260px]">
                      <div className="font-semibold text-[#101B3A]">{brand.name}</div>
                      {brand.description && (
                        <div className="text-[12.5px] text-[#64748B] truncate mt-0.5">
                          {brand.description}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      {brand.websiteUrl ? (
                        <a
                          href={brand.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#075BFF] hover:underline max-w-[180px] truncate"
                        >
                          <span className="truncate">{brand.websiteUrl.replace(/^https?:\/\//, '')}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-[12.5px] text-[#94A3B8]">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <button
                        type="button"
                        onClick={() => onToggleBrand(brand.id)}
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]'
                            : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isActive ? 'bg-[#16A34A]' : 'bg-[#94A3B8]'
                          }`}
                        />
                        {isActive ? 'Visible' : 'Hidden'}
                      </button>
                    </td>
                    <td className="py-3.5 pl-3 pr-5 sm:pr-6 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(brand)}
                          aria-label={`Edit ${brand.name}`}
                          className="inline-flex items-center justify-center w-8 h-7 rounded-full border border-[#E2E8F0] text-[#475569] hover:border-[#075BFF] hover:text-[#075BFF] hover:bg-[#EEF4FF] transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(brand)}
                          aria-label={`Delete ${brand.name}`}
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
                  <td colSpan={6} className="py-10 text-center text-[#64748B]">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#075BFF]" />
                      <span>Loading brands from Firestore...</span>
                    </span>
                  </td>
                </tr>
              )}
              {!loading && error && (
                <tr>
                  <td colSpan={6} className="py-10 px-6 text-center text-[13.5px] text-red-700">
                    {error}
                  </td>
                </tr>
              )}
              {!loading && !error && filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[#64748B]">
                    No brands found. Add a brand or load the default partner brands above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Brand Modal */}
      {editing !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B3A]/45 p-4 overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-[500px] rounded-[18px] bg-white border border-[#E5E9F0] p-6 shadow-xl text-left my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-bold text-[#101B3A]">
                {editing === 'new' ? 'Add Partner Brand' : 'Edit Partner Brand'}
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
              {/* Logo Upload & Live Card Preview */}
              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
                  Brand Logo Image
                </label>
                <div className="rounded-[12px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-[180px] h-[78px] rounded-[12px] bg-white border border-[#DCE8FE] shadow-sm px-3 flex items-center justify-center shrink-0 overflow-hidden">
                    {previewBrand.logoUrl || previewBrand.logoKey ? (
                      <div className="scale-[0.82] origin-center flex items-center justify-center">
                        <BrandLogoRenderer brand={previewBrand} imgClassName="max-h-[52px] max-w-[155px]" />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center text-[#94A3B8] text-[11.5px]">
                        <ImageIcon className="w-5 h-5 mb-1" />
                        <span>Logo Preview</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 w-full text-left">
                    <label className="inline-flex items-center justify-center gap-2 h-[36px] rounded-[9px] bg-white border border-[#DCE8FE] hover:border-[#075BFF] px-3.5 text-[13px] font-semibold text-[#075BFF] cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{pendingFile || form.logoUrl ? 'Change Logo' : 'Upload Logo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                    {(pendingFile || form.logoUrl) && (
                      <button
                        type="button"
                        onClick={() => {
                          clearPendingFile();
                          setForm((prev) => ({ ...prev, logoUrl: '', logoStoragePath: '' }));
                        }}
                        className="ml-2.5 text-[12.5px] font-medium text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                    <p className="mt-1.5 text-[11.5px] text-[#64748B]">
                      PNG, SVG, JPG or WebP up to 5 MB. Preview updates immediately.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                    Brand Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. FastBill"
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
              </div>

              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                  Website URL
                </label>
                <input
                  type="url"
                  value={form.websiteUrl}
                  onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
                  placeholder="https://example.com"
                  className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief note about this brand or partnership..."
                  className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF] resize-none"
                />
              </div>

              <label className="flex items-center justify-between rounded-[10px] border border-[#E5E9F0] px-3.5 py-2.5 cursor-pointer">
                <div>
                  <div className="text-[13.5px] font-semibold text-[#101B3A]">
                    Visible on Homepage
                  </div>
                  <div className="text-[12px] text-[#64748B]">
                    Show this brand in the Trusted by Leading Brands carousel
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(form.active)}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  className="w-4 h-4 accent-[#075BFF]"
                />
              </label>

              {saving && uploadProgress !== null && (
                <div className="rounded-[10px] bg-[#F8FAFF] border border-[#DCE8FE] p-3">
                  <div className="flex items-center justify-between text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
                    <span>Uploading logo to Firebase Storage...</span>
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
                      : 'Save Brand'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Partner Brand"
        message={`Delete "${deleteTarget?.name}" from Brands Management? It will be removed immediately from the public Trusted by Leading Brands section.`}
        confirmLabel="Delete Brand"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
