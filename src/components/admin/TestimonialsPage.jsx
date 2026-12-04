import React, { useState } from 'react';
import { Plus, Star, Pencil, Trash2, User, X } from 'lucide-react';

export default function TestimonialsPage({
  testimonials,
  onSaveTestimonial,
  onToggleFeatured,
  onDeleteTestimonial,
}) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', role: '', rating: 5, quote: '' });

  const openNew = () => {
    setEditing('new');
    setForm({ name: '', role: '', rating: 5, quote: '' });
  };

  const openEdit = (item) => {
    setEditing(item.id);
    setForm({
      name: item.name,
      role: item.role,
      rating: item.rating,
      quote: item.quote,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.quote.trim()) return;
    onSaveTestimonial(
      {
        name: form.name.trim(),
        role: form.role.trim() || 'Founder',
        rating: Number(form.rating) || 5,
        quote: form.quote.trim(),
        featured: true,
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
            Testimonials
          </h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Manage client reviews and featured founder quotes shown on the website.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 h-[40px] rounded-[10px] bg-[#075BFF] hover:bg-[#004AE0] px-4 text-[13.5px] font-semibold text-white transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Testimonials Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="rounded-[14px] bg-white border border-[#E5E9F0] p-5 shadow-[0_2px_10px_rgba(16,27,58,0.03)] flex flex-col justify-between text-left"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1" aria-label={`${item.rating} stars`}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFeatured(item.id)}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold cursor-pointer transition-colors ${
                    item.featured
                      ? 'bg-[#EEF4FF] text-[#075BFF]'
                      : 'bg-[#F1F5F9] text-[#64748B]'
                  }`}
                >
                  {item.featured ? 'Featured' : 'Hidden'}
                </button>
              </div>

              <p className="mt-3.5 text-[14px] leading-[1.6] text-[#334155]">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#EEF4FF] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-[#075BFF]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[14px] font-bold text-[#101B3A] truncate">{item.name}</div>
                  <div className="text-[12px] text-[#64748B] truncate">{item.role}</div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit testimonial from ${item.name}`}
                  className="inline-flex items-center justify-center w-8 h-7 rounded-full border border-[#E2E8F0] text-[#475569] hover:border-[#075BFF] hover:text-[#075BFF] hover:bg-[#EEF4FF] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTestimonial(item.id)}
                  aria-label={`Delete testimonial from ${item.name}`}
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
            className="w-full max-w-[460px] rounded-[16px] bg-white border border-[#E5E9F0] p-6 shadow-xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-bold text-[#101B3A]">
                {editing === 'new' ? 'Add Testimonial' : 'Edit Testimonial'}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Client Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Reihan Reza"
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Designation</label>
                  <input
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="e.g. Founder"
                    className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1">Quote</label>
                <textarea
                  required
                  rows={3}
                  value={form.quote}
                  onChange={(e) => setForm({ ...form, quote: e.target.value })}
                  placeholder="Client feedback..."
                  className="w-full rounded-[10px] border border-[#E5E9F0] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#075BFF]"
                />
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
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
