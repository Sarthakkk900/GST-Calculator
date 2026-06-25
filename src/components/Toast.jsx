'use client';

/**
 * Toast.jsx
 * Fixed-position toast notification system.
 * Renders a stack of toasts in the top-right corner with auto-dismiss.
 */

import React from 'react';

/** Icon per toast type */
const TOAST_ICONS = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
};

function ToastItem({ toast, onRemove }) {
  return (
    <div className={`toast toast--${toast.type}`} role="alert">
      <span className="toast__icon">{TOAST_ICONS[toast.type] || 'ℹ'}</span>
      <span className="toast__message">{toast.message}</span>
      <button
        className="toast__close"
        onClick={() => onRemove(toast.id)}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

export default function ToastContainer({ toasts, onRemove }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container no-print" aria-live="polite">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}
