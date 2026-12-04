import React from 'react';
import { AlertTriangle, X, Loader2 } from 'lucide-react';

export default function ConfirmDeleteModal({
  open,
  title = 'Confirm Delete',
  message = 'Are you sure you want to delete this item? This action cannot be undone.',
  confirmLabel = 'Delete',
  busy = false,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B3A]/45 p-4"
      onClick={() => !busy && onCancel()}
    >
      <div
        className="w-full max-w-[420px] rounded-[16px] bg-white border border-[#E5E9F0] p-6 shadow-xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 id="confirm-delete-title" className="text-[17px] font-bold text-[#101B3A]">
                {title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">{message}</p>
            </div>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="w-8 h-8 rounded-lg border border-[#E5E9F0] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] cursor-pointer shrink-0 disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="h-[38px] rounded-[10px] border border-[#E5E9F0] px-4 text-[13.5px] font-medium text-[#475569] hover:bg-[#F8FAFC] cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="inline-flex items-center justify-center gap-2 h-[38px] rounded-[10px] bg-red-600 hover:bg-red-700 px-4 text-[13.5px] font-semibold text-white transition-colors cursor-pointer disabled:opacity-60"
          >
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
