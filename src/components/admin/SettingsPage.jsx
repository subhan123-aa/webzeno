import React, { useState, useEffect } from 'react';
import { CheckCircle2, Database, Loader2 } from 'lucide-react';

export default function SettingsPage({ settings, onSaveSettings, onSeedInitialContent }) {
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [savedBanner, setSavedBanner] = useState('');

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      await onSaveSettings(form);
      setSavedBanner('Settings saved to Firestore.');
      setTimeout(() => setSavedBanner(''), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleSeed = async () => {
    if (seeding) return;
    setSeeding(true);
    try {
      await onSeedInitialContent();
      setSavedBanner('Initial Projects, Services, Testimonials, and Settings synced to Firestore.');
      setTimeout(() => setSavedBanner(''), 4000);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="max-w-[780px] text-left">
      <div>
        <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#101B3A]">
          Settings
        </h1>
        <p className="mt-1 text-[14px] text-[#64748B]">
          Update administrator profile, agency contact details, and Firestore settings.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* General & Contact Settings */}
        <div className="rounded-[14px] bg-white border border-[#E5E9F0] p-5 sm:p-6 shadow-[0_2px_10px_rgba(16,27,58,0.03)] space-y-4">
          <h2 className="text-[16px] font-bold text-[#101B3A]">Agency &amp; Profile</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
                Agency Name
              </label>
              <input
                value={form.agencyName}
                onChange={(e) => setForm({ ...form, agencyName: e.target.value })}
                className="w-full rounded-[10px] border border-[#E5E9F0] px-3.5 py-2 text-[14px] text-[#101B3A] focus:outline-none focus:border-[#075BFF]"
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
                Administrator Name
              </label>
              <input
                value={form.adminName}
                onChange={(e) => setForm({ ...form, adminName: e.target.value })}
                className="w-full rounded-[10px] border border-[#E5E9F0] px-3.5 py-2 text-[14px] text-[#101B3A] focus:outline-none focus:border-[#075BFF]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
                Contact Email
              </label>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-[10px] border border-[#E5E9F0] px-3.5 py-2 text-[14px] text-[#101B3A] focus:outline-none focus:border-[#075BFF]"
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
                WhatsApp Number
              </label>
              <input
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full rounded-[10px] border border-[#E5E9F0] px-3.5 py-2 text-[14px] text-[#101B3A] focus:outline-none focus:border-[#075BFF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold text-[#101B3A] mb-1.5">
              Office Address
            </label>
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full rounded-[10px] border border-[#E5E9F0] px-3.5 py-2 text-[14px] text-[#101B3A] focus:outline-none focus:border-[#075BFF]"
            />
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-[14px] bg-white border border-[#E5E9F0] p-5 sm:p-6 shadow-[0_2px_10px_rgba(16,27,58,0.03)] space-y-3.5">
          <h2 className="text-[16px] font-bold text-[#101B3A]">Notifications</h2>

          {[
            { key: 'emailAlerts', label: 'Email alerts on new enquiries' },
            { key: 'whatsappAlerts', label: 'WhatsApp instant notifications' },
            { key: 'weeklyDigest', label: 'Weekly analytics summary' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center justify-between py-1 cursor-pointer">
              <span className="text-[14px] text-[#334155]">{label}</span>
              <input
                type="checkbox"
                checked={Boolean(form[key])}
                onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                className="w-4 h-4 accent-[#075BFF] cursor-pointer"
              />
            </label>
          ))}
        </div>

        {savedBanner && (
          <div role="status" className="rounded-[10px] bg-emerald-50 border border-emerald-200 px-4 py-2.5 flex items-center gap-2 text-[13.5px] text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{savedBanner}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={seeding}
            onClick={handleSeed}
            className="inline-flex items-center gap-2 h-[40px] rounded-[10px] border border-[#E5E9F0] bg-white hover:bg-[#F8FAFC] disabled:opacity-60 px-4 text-[13.5px] font-medium text-[#475569] cursor-pointer"
          >
            {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
            <span>Seed Empty Collections</span>
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 h-[40px] rounded-[10px] bg-[#075BFF] hover:bg-[#004AE0] disabled:opacity-60 px-6 text-[14px] font-semibold text-white transition-colors cursor-pointer"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}

