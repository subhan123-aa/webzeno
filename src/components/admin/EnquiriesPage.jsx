import React, { useState, useMemo } from 'react';
import { Eye, Search, Trash2, X } from 'lucide-react';
import { getServicePillStyle } from './DashboardHome';

export const ENQUIRY_STATUSES = ['New', 'Contacted', 'In Progress', 'Completed'];

const STATUS_BADGE = {
  New: 'bg-[#EEF4FF] text-[#075BFF]',
  Contacted: 'bg-[#FEF3C7] text-[#B45309]',
  'In Progress': 'bg-[#EDE9FE] text-[#6D28D9]',
  Completed: 'bg-[#DCFCE7] text-[#15803D]',
};

export default function EnquiriesPage({
  enquiries,
  onViewEnquiry,
  onStatusChange,
  onDeleteEnquiry,
}) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((item) => {
      const name = (item.fullName || item.name || '').toLowerCase();
      const email = (item.email || '').toLowerCase();
      const phone = (item.phone || '').toLowerCase();
      const service = (item.service || '').toLowerCase();
      const msg = (item.details || item.message || '').toLowerCase();
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      const matchesQuery =
        !q ||
        name.includes(q) ||
        email.includes(q) ||
        phone.includes(q) ||
        service.includes(q) ||
        msg.includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [enquiries, query, statusFilter]);

  const handleConfirmDelete = async () => {
    if (!confirmDelete || deleting) return;
    setDeleting(true);
    try {
      await onDeleteEnquiry(confirmDelete.id);
      setConfirmDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div>
        <h1 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#101B3A]">
          Enquiries
        </h1>
        <p className="mt-1 text-[14px] text-[#64748B]">
          Real-time client project enquiries synced from Firestore.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-[320px]">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, service..."
            className="w-full h-[40px] rounded-[10px] bg-white border border-[#E5E9F0] pl-10 pr-3.5 text-[13.5px] text-[#101B3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#075BFF]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', ...ENQUIRY_STATUSES].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`h-[34px] rounded-lg px-3.5 text-[13px] font-medium transition-colors cursor-pointer ${
                statusFilter === tab
                  ? 'bg-[#EBF2FF] text-[#075BFF] font-semibold'
                  : 'bg-white border border-[#E5E9F0] text-[#475569] hover:text-[#101B3A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table Card */}
      <div className="mt-5 rounded-[14px] bg-white border border-[#E5E9F0] shadow-[0_2px_10px_rgba(16,27,58,0.03)] overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[820px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#F1F5F9] text-[12.5px] font-semibold text-[#475569]">
                <th className="py-3.5 pl-5 sm:pl-6 pr-3 w-12">#</th>
                <th className="py-3.5 px-3">Customer</th>
                <th className="py-3.5 px-3">Service</th>
                <th className="py-3.5 px-3">Budget</th>
                <th className="py-3.5 px-3">Message</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3 whitespace-nowrap">Date</th>
                <th className="py-3.5 pl-3 pr-5 sm:pr-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] text-[13.5px] text-[#101B3A]">
              {filtered.map((item, idx) => {
                const customerName = item.fullName || item.name || 'Unnamed';
                return (
                  <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3.5 pl-5 sm:pl-6 pr-3 text-[#64748B] font-medium">
                      {idx + 1}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-semibold text-[#101B3A]">{customerName}</div>
                      <div className="text-[12px] text-[#64748B]">
                        {item.email} • {item.phone}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold ${getServicePillStyle(
                          item.service,
                        )}`}
                      >
                        {item.service}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-[12.5px] text-[#475569] whitespace-nowrap">
                      {item.budget || '—'}
                    </td>
                    <td className="py-3.5 px-3 text-[#475569] max-w-[230px] truncate">
                      {item.details || item.message}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <select
                        aria-label={`Status for ${customerName}`}
                        value={item.status || 'New'}
                        onChange={(e) => onStatusChange(item.id, e.target.value)}
                        className={`rounded-full px-2.5 py-1 text-[12px] font-semibold border-0 cursor-pointer focus:outline-none ${
                          STATUS_BADGE[item.status] || 'bg-[#F1F5F9] text-[#475569]'
                        }`}
                      >
                        {ENQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-3 text-[#475569] whitespace-nowrap">
                      {item.date}
                    </td>
                    <td className="py-3.5 pl-3 pr-5 sm:pr-6 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onViewEnquiry(item)}
                          aria-label={`View enquiry from ${customerName}`}
                          className="inline-flex items-center justify-center w-8 h-7 rounded-full border border-[#E2E8F0] text-[#475569] hover:border-[#075BFF] hover:text-[#075BFF] hover:bg-[#EEF4FF] transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(item)}
                          aria-label={`Delete enquiry from ${customerName}`}
                          className="inline-flex items-center justify-center w-8 h-7 rounded-full border border-[#E2E8F0] text-[#64748B] hover:border-red-300 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-[#64748B]">
                    No enquiries match the current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B3A]/40 p-4"
          onClick={() => !deleting && setConfirmDelete(null)}
        >
          <div
            className="w-full max-w-[400px] rounded-[16px] bg-white border border-[#E5E9F0] p-6 shadow-xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[17px] font-bold text-[#101B3A]">Delete Enquiry</h3>
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="w-8 h-8 rounded-lg border border-[#E5E9F0] flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[13.5px] leading-[1.55] text-[#475569]">
              Are you sure you want to permanently delete the enquiry from{' '}
              <span className="font-semibold text-[#101B3A]">
                {confirmDelete.fullName || confirmDelete.name}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmDelete(null)}
                className="h-[38px] rounded-[10px] border border-[#E5E9F0] px-4 text-[13.5px] font-medium text-[#475569] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="h-[38px] rounded-[10px] bg-red-600 hover:bg-red-700 disabled:opacity-60 px-4 text-[13.5px] font-semibold text-white cursor-pointer"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
