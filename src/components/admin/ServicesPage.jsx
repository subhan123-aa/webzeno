import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, Layers } from 'lucide-react';

export default function ServicesPage({ services, onSaveService, onToggleService, onDeleteService }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', category: '', price: '', timeline: '' });

  const openNew = () => {
    setEditing('new');
    setForm({ name: '', category: '', price: '₹25,000+', timeline: '2–4 weeks' });
  };

  const openEdit = (service) => {
    setEditing(service.id);
    setForm({
      name: service.name,
      category: service.category,
      price: service.price,
      timeline: service.timeline,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSaveService(
      {
        name: form.name.trim(),
        category: form.category.trim() || 'Digital Product',
        price: form.price.trim() || 'Custom',
        timeline: form.timeline.trim() || '2–4 weeks',
        active: true,
      },
      editing === 'new' ? null : editing,
    );
    setEditing(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#101B3A]">
            Services
          </h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Configure active agency service offerings, pricing tiers, and delivery timelines.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 h-[40px] rounded-[10px] bg-[#075BFF] hover:bg-[#004AE0] px-4 text-[13.5px] font-semibold text-white transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      {/* Services Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
        {services.map((service) => (
          <div
            key={service.id}
            className="rounded-[14px] bg-white border border-[#E5E9F0] p-5 shadow-[0_2px_10px_rgba(16,27,58,0.03)] flex flex-col justify-between text-left"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#EEF4FF] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-[#075BFF]" strokeWidth={1.85} />
                </div>
                <button
                  type="button"
                  onClick={() => onToggleService(service.id)}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                    service.active
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#F1F5F9] text-[#64748B]'
                  }`}
                >
                  {service.active ? 'Active' : 'Paused'}
                </button>
              </div>

              <h3 className="mt-4 text-[16px] font-bold text-[#101B3A]">
                {service.name}
              </h3>
              <p className="text-[13px] text-[#64748B] mt-0.5">{service.category}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
              <div className="text-[13px] text-[#475569]">
                <span className="font-bold text-[#101B3A]">{service.price}</span>
                <span className="mx-1.5 text-[#CBD5E1]">•</span>
                <span>{service.timeline}</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(service)}
                  aria-label={`Edit ${service.name}`}
                  className="inline-flex items-center justify-center w-8 h-7 rounded-full border border-[#E2E8F0] text-[#475569] hover:border-[#075BFF] hover:text-[#075BFF] hover:bg-[#EEF4FF] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteService(service.id)}
                  aria-label={`Delete ${service.name}`}
                  className="inline-flex items-center justify-center w-8 h-7 rounded-full border border-[#E2E8F0] text-[#64748B] hover:border-red-300 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B3A]/40 p-4"
          onClick={() => setEditing(null)}
        >
          <div
            className="w-full max-w-[440px] rounded-[16px] bg-white border border-[#E5E9F0] p-6 shadow-xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-bold text-[#101B3A]">
                {editing === 'new' ? 'Add Service' : 'Edit Service'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="w-8 h-8 rounded-lg border border-[#E5E9F0] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Service Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Custom SaaS Platform"
                  className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Category / Stack</label>
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="e.g. Next.js & Node.js"
                  className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Starting Price</label>
                  <input
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="₹35,000+"
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Timeline</label>
                  <input
                    value={form.timeline}
                    onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    placeholder="3–5 weeks"
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="h-[38px] rounded-[10px] border border-[#E5E9F0] px-4 text-[13.5px] font-medium text-[#475569] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[38px] rounded-[10px] bg-[#075BFF] hover:bg-[#004AE0] px-4 text-[13.5px] font-semibold text-white cursor-pointer"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
