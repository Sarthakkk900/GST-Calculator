'use client';

/**
 * InvoiceTable.jsx
 * Product table with add/remove rows, inline validation,
 * and responsive card layout on mobile.
 */

import React from 'react';
import Button from './Button';
import { formatCurrency } from '@/utils/calculations';

/** Supported GST rates */
const GST_RATES = [0, 5, 12, 18, 28];

/** Single product row (desktop table row) */
function ProductRow({ product, index, onUpdate, onRemove, errors }) {
  const handleChange = (field) => (e) => {
    onUpdate(product.id, field, e.target.value);
  };

  return (
    <tr className="product-row product-row--animate">
      {/* Row number */}
      <td className="product-row__cell product-row__cell--num">{index + 1}</td>

      {/* Product Name */}
      <td className="product-row__cell">
        <input
          type="text"
          className={`form-input form-input--table ${errors[`${index}-name`] ? 'form-input--error' : ''}`}
          value={product.name}
          onChange={handleChange('name')}
          placeholder="Product name"
          aria-label={`Product ${index + 1} name`}
        />
        {errors[`${index}-name`] && (
          <span className="form-error">{errors[`${index}-name`]}</span>
        )}
      </td>

      {/* Quantity */}
      <td className="product-row__cell">
        <input
          type="number"
          className={`form-input form-input--table form-input--number ${errors[`${index}-quantity`] ? 'form-input--error' : ''}`}
          value={product.quantity}
          onChange={handleChange('quantity')}
          placeholder="0"
          min="0"
          aria-label={`Product ${index + 1} quantity`}
        />
        {errors[`${index}-quantity`] && (
          <span className="form-error">{errors[`${index}-quantity`]}</span>
        )}
      </td>

      {/* Price */}
      <td className="product-row__cell">
        <input
          type="number"
          className={`form-input form-input--table form-input--number ${errors[`${index}-price`] ? 'form-input--error' : ''}`}
          value={product.price}
          onChange={handleChange('price')}
          placeholder="0.00"
          min="0"
          step="0.01"
          aria-label={`Product ${index + 1} price`}
        />
        {errors[`${index}-price`] && (
          <span className="form-error">{errors[`${index}-price`]}</span>
        )}
      </td>

      {/* GST % */}
      <td className="product-row__cell">
        <select
          className="form-input form-input--table form-select"
          value={product.gstPercent}
          onChange={handleChange('gstPercent')}
          aria-label={`Product ${index + 1} GST rate`}
        >
          {GST_RATES.map((rate) => (
            <option key={rate} value={rate}>
              {rate}%
            </option>
          ))}
        </select>
      </td>

      {/* Computed: Taxable Amount */}
      <td className="product-row__cell product-row__cell--computed">
        {formatCurrency(product.taxableAmount)}
      </td>

      {/* Computed: GST Amount */}
      <td className="product-row__cell product-row__cell--computed">
        {formatCurrency(product.gstAmount)}
      </td>

      {/* Computed: Row Total */}
      <td className="product-row__cell product-row__cell--computed product-row__cell--total">
        {formatCurrency(product.total)}
      </td>

      {/* Delete */}
      <td className="product-row__cell product-row__cell--actions no-print">
        <Button
          variant="danger"
          size="sm"
          onClick={() => onRemove(product.id)}
          title="Remove product"
          aria-label={`Remove product ${index + 1}`}
          className="btn--icon-only"
        >
          🗑
        </Button>
      </td>
    </tr>
  );
}

/** Mobile product card (shown on small screens) */
function ProductCard({ product, index, onUpdate, onRemove, errors }) {
  const handleChange = (field) => (e) => {
    onUpdate(product.id, field, e.target.value);
  };

  return (
    <div className="product-card product-row--animate">
      <div className="product-card__header">
        <span className="product-card__number">#{index + 1}</span>
        <Button
          variant="danger"
          size="sm"
          onClick={() => onRemove(product.id)}
          title="Remove product"
          aria-label={`Remove product ${index + 1}`}
          className="btn--icon-only no-print"
        >
          🗑
        </Button>
      </div>

      <div className="product-card__fields">
        <div className="form-group">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className={`form-input ${errors[`${index}-name`] ? 'form-input--error' : ''}`}
            value={product.name}
            onChange={handleChange('name')}
            placeholder="Product name"
          />
          {errors[`${index}-name`] && (
            <span className="form-error">{errors[`${index}-name`]}</span>
          )}
        </div>

        <div className="product-card__row">
          <div className="form-group">
            <label className="form-label">Qty</label>
            <input
              type="number"
              className={`form-input form-input--number ${errors[`${index}-quantity`] ? 'form-input--error' : ''}`}
              value={product.quantity}
              onChange={handleChange('quantity')}
              placeholder="0"
              min="0"
            />
            {errors[`${index}-quantity`] && (
              <span className="form-error">{errors[`${index}-quantity`]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Price (₹)</label>
            <input
              type="number"
              className={`form-input form-input--number ${errors[`${index}-price`] ? 'form-input--error' : ''}`}
              value={product.price}
              onChange={handleChange('price')}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
            {errors[`${index}-price`] && (
              <span className="form-error">{errors[`${index}-price`]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">GST %</label>
            <select
              className="form-input form-select"
              value={product.gstPercent}
              onChange={handleChange('gstPercent')}
            >
              {GST_RATES.map((rate) => (
                <option key={rate} value={rate}>
                  {rate}%
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="product-card__summary">
          <div className="product-card__summary-item">
            <span>Taxable</span>
            <span>{formatCurrency(product.taxableAmount)}</span>
          </div>
          <div className="product-card__summary-item">
            <span>GST</span>
            <span>{formatCurrency(product.gstAmount)}</span>
          </div>
          <div className="product-card__summary-item product-card__summary-item--total">
            <span>Total</span>
            <span>{formatCurrency(product.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InvoiceTable({
  products,
  errors,
  onUpdateProduct,
  onRemoveProduct,
  onAddProduct,
}) {
  return (
    <section className="card" id="invoice-table">
      <h2 className="card__title">
        <span className="card__title-icon">📦</span>
        Products
      </h2>

      {/* Desktop table */}
      <div className="table-wrapper hide-on-mobile">
        <table className="invoice-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Qty</th>
              <th>Price (₹)</th>
              <th>GST %</th>
              <th>Taxable Amt</th>
              <th>GST Amt</th>
              <th>Total</th>
              <th className="no-print">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <ProductRow
                key={product.id}
                product={product}
                index={index}
                onUpdate={onUpdateProduct}
                onRemove={onRemoveProduct}
                errors={errors}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="product-cards show-on-mobile">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onUpdate={onUpdateProduct}
            onRemove={onRemoveProduct}
            errors={errors}
          />
        ))}
      </div>

      {/* Add product button */}
      <div className="table-actions no-print">
        <Button
          variant="secondary"
          onClick={onAddProduct}
          id="add-product-btn"
          icon="＋"
        >
          Add Product
        </Button>
      </div>
    </section>
  );
}
