'use client';

/**
 * InvoiceForm.jsx
 * Invoice information card: number, date, customer name, phone.
 * All inputs are controlled via the parent's state.
 */

import React from 'react';

export default function InvoiceForm({ invoiceInfo, onUpdate }) {
  const handleChange = (field) => (e) => {
    onUpdate(field, e.target.value);
  };

  return (
    <section className="card" id="invoice-form">
      <h2 className="card__title">
        <span className="card__title-icon">📋</span>
        Invoice Details
      </h2>
      <div className="form-grid">
        {/* Invoice Number */}
        <div className="form-group">
          <label htmlFor="invoice-number" className="form-label">
            Invoice Number
          </label>
          <input
            id="invoice-number"
            type="text"
            className="form-input"
            value={invoiceInfo.invoiceNumber}
            onChange={handleChange('invoiceNumber')}
            placeholder="INV-20260625-0001"
          />
        </div>

        {/* Invoice Date */}
        <div className="form-group">
          <label htmlFor="invoice-date" className="form-label">
            Invoice Date
          </label>
          <input
            id="invoice-date"
            type="date"
            className="form-input"
            value={invoiceInfo.invoiceDate}
            onChange={handleChange('invoiceDate')}
          />
        </div>

        {/* Customer Name */}
        <div className="form-group">
          <label htmlFor="customer-name" className="form-label">
            Customer Name
          </label>
          <input
            id="customer-name"
            type="text"
            className="form-input"
            value={invoiceInfo.customerName}
            onChange={handleChange('customerName')}
            placeholder="Enter customer name"
          />
        </div>

        {/* Customer Phone (optional) */}
        <div className="form-group">
          <label htmlFor="customer-phone" className="form-label">
            Customer Phone <span className="form-label--optional">(optional)</span>
          </label>
          <input
            id="customer-phone"
            type="tel"
            className="form-input"
            value={invoiceInfo.customerPhone}
            onChange={handleChange('customerPhone')}
            placeholder="Enter phone number"
          />
        </div>
      </div>
    </section>
  );
}
