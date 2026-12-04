import React from 'react';
import { Mail, Layers, LayoutGrid, Star, Eye, ArrowRight } from 'lucide-react';

export function getServicePillStyle(service = '') {
  if (service.includes('Mobile')) {
    return 'bg-[#EDE9FE] text-[#6D28D9]';
  }
  if (service.includes('UI/UX') || service.includes('Design')) {
    return 'bg-[#DCFCE7] text-[#15803D]';
  }
  return 'bg-[#DBEAFE] text-[#1D4ED8]';
}

export default function DashboardHome({
  totalEnquiries,
  projectsCount,
  servicesCount,
  testimonialsCount,
  enquiries,
  loadingData,
  enquiriesError = '',
  onNavigate,
  onViewEnquiry,
}) {
  const summaryCards = [
    {
      label: 'Total Enquiries',
      value: totalEnquiries,
      Icon: Mail,
      target: 'enquiries',
    },
    {
      label: 'Projects',
      value: projectsCount,
      Icon: Layers,
      target: 'projects',
    },
    {
      label: 'Services',
      value: servicesCount,
      Icon: LayoutGrid,
      target: 'services',
    },
    {
      label: 'Testimonials',
      value: testimonialsCount,
      Icon: Star,
      target: 'testimonials',
    },
  ];

  const recentEnquiries = enquiries.slice(0, 5);

  return (
    <div>
      {/* Page Heading */}
      <div>
        <h1 className="text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#101B3A] leading-tight">
          Dashboard
        </h1>
        <p className="mt-1 text-[14px] sm:text-[14.5px] text-[#64748B]">
          Manage your website content, projects and enquiries.
        </p>
      </div>

      {/* Four Summary Cards */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {summaryCards.map(({ label, value, Icon, target }) => (
          <button
            key={label}
            type="button"
            onClick={() => onNavigate(target)}
            className="rounded-[14px] bg-white border border-[#E5E9F0] p-5 text-left shadow-[0_2px_10px_rgba(16,27,58,0.03)] hover:border-[#BFD4FE] hover:shadow-[0_6px_18px_rgba(7,91,255,0.07)] transition-all duration-150 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-[10px] bg-[#EEF4FF] flex items-center justify-center mb-4">
              <Icon className="w-5 h-5 text-[#075BFF]" strokeWidth={1.85} />
            </div>
            <div className="text-[13.5px] font-medium text-[#475569] group-hover:text-[#101B3A] transition-colors">
              {label}
            </div>
            <div className="mt-1 text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#101B3A] leading-none">
              {loadingData ? '—' : value}
            </div>
          </button>
        ))}
      </div>

      {/* Recent Enquiries Table */}
      <div className="mt-6 rounded-[14px] bg-white border border-[#E5E9F0] shadow-[0_2px_10px_rgba(16,27,58,0.03)] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 flex items-center justify-between border-b border-[#F1F5F9]">
          <h2 className="text-[16px] sm:text-[17px] font-bold text-[#101B3A]">
            Recent Enquiries
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('enquiries')}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#075BFF] hover:text-[#0044CC] transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#F1F5F9] text-[12.5px] font-semibold text-[#475569]">
                <th className="py-3.5 pl-5 sm:pl-6 pr-3 w-12">#</th>
                <th className="py-3.5 px-3">Name</th>
                <th className="py-3.5 px-3">Service</th>
                <th className="py-3.5 px-3">Message</th>
                <th className="py-3.5 px-3 whitespace-nowrap">Date</th>
                <th className="py-3.5 pl-3 pr-5 sm:pr-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] text-[13.5px] text-[#101B3A]">
              {recentEnquiries.map((item, idx) => (
                <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="py-3.5 pl-5 sm:pl-6 pr-3 text-[#64748B] font-medium">
                    {idx + 1}
                  </td>
                  <td className="py-3.5 px-3 font-medium text-[#101B3A] whitespace-nowrap">
                    {item.fullName || item.name}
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
                  <td className="py-3.5 px-3 text-[#475569] max-w-[290px] truncate">
                    {item.details || item.message}
                  </td>
                  <td className="py-3.5 px-3 text-[#475569] whitespace-nowrap">
                    {item.date}
                  </td>
                  <td className="py-3.5 pl-3 pr-5 sm:pr-6 text-right">
                    <button
                      type="button"
                      onClick={() => onViewEnquiry(item)}
                      aria-label={`View enquiry from ${item.fullName || item.name}`}
                      className="inline-flex items-center justify-center w-9 h-7 rounded-full border border-[#E2E8F0] text-[#475569] hover:border-[#075BFF] hover:text-[#075BFF] hover:bg-[#EEF4FF] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" strokeWidth={1.85} />
                    </button>
                  </td>
                </tr>
              ))}
              {!loadingData && enquiriesError && (
                <tr>
                  <td colSpan={6} className="py-8 px-5 text-center text-[13px] text-red-700">
                    {enquiriesError}
                  </td>
                </tr>
              )}
              {!loadingData && !enquiriesError && recentEnquiries.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#64748B]">
                    No enquiries recorded in Firestore yet.
                  </td>
                </tr>
              )}
              {loadingData && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#64748B]">
                    Loading live enquiries from Firestore...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
