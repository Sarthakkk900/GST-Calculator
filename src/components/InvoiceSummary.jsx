'use client';

/**
 * InvoiceSummary.jsx
 * Displays subtotal, GST total, and grand total with a copy button.
 */

import React from 'react';
import Button from './Button';
import { formatCurrency } from '@/utils/calculations';

export default function InvoiceSummary({
  subtotal,
  totalGST,
  grandTotal,
  onCopyGrandTotal,
}) {
  return (
    <section className="card summary-card" id="invoice-summary">
      <h2 className="card__title">
        <span className="card__title-icon">📊</span>
        Invoice Summary
      </h2>

      <div className="summary">
        {/* Subtotal */}
        <div className="summary__row">
          <span className="summary__label">Subtotal</span>
          <span className="summary__value">{formatCurrency(subtotal)}</span>
        </div>

        {/* GST Total */}
        <div className="summary__row">
          <span className="summary__label">GST Total</span>
          <span className="summary__value summary__value--gst">
            {formatCurrency(totalGST)}
          </span>
        </div>

        {/* Divider */}
        <div className="summary__divider" />

        {/* Grand Total */}
        <div className="summary__row summary__row--grand">
          <span className="summary__label summary__label--grand">Grand Total</span>
          <span className="summary__value summary__value--grand">
            {formatCurrency(grandTotal)}
          </span>
        </div>

        {/* Copy button */}
        <div className="summary__actions no-print">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onCopyGrandTotal(grandTotal)}
            id="copy-grand-total-btn"
            icon="📋"
            title="Copy grand total to clipboard"
          >
            Copy Grand Total
          </Button>
        </div>
      </div>
    </section>
  );
}
