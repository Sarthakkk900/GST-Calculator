/**
 * calculations.js
 * Pure utility functions for GST invoice calculations and currency formatting.
 * All functions are side-effect free and easily testable.
 */

/**
 * Calculate the taxable amount (before GST).
 * @param {number} quantity - Number of units
 * @param {number} price - Price per unit
 * @returns {number} Taxable amount
 */
export function calcTaxableAmount(quantity, price) {
  const qty = Number(quantity) || 0;
  const prc = Number(price) || 0;
  return qty * prc;
}

/**
 * Calculate GST amount from a taxable amount and GST percentage.
 * @param {number} taxableAmount - The pre-tax amount
 * @param {number} gstPercent - GST rate (0, 5, 12, 18, or 28)
 * @returns {number} GST amount
 */
export function calcGSTAmount(taxableAmount, gstPercent) {
  const taxable = Number(taxableAmount) || 0;
  const gst = Number(gstPercent) || 0;
  return (taxable * gst) / 100;
}

/**
 * Calculate the total for a single row (taxable + GST).
 * @param {number} taxableAmount
 * @param {number} gstAmount
 * @returns {number} Row total
 */
export function calcRowTotal(taxableAmount, gstAmount) {
  return (Number(taxableAmount) || 0) + (Number(gstAmount) || 0);
}

/**
 * Calculate subtotal across all products (sum of taxable amounts).
 * @param {Array} products - Array of product objects
 * @returns {number} Subtotal
 */
export function calcSubtotal(products) {
  return products.reduce((sum, product) => {
    return sum + calcTaxableAmount(product.quantity, product.price);
  }, 0);
}

/**
 * Calculate total GST across all products.
 * @param {Array} products - Array of product objects
 * @returns {number} Total GST
 */
export function calcTotalGST(products) {
  return products.reduce((sum, product) => {
    const taxable = calcTaxableAmount(product.quantity, product.price);
    return sum + calcGSTAmount(taxable, product.gstPercent);
  }, 0);
}

/**
 * Calculate grand total (subtotal + total GST).
 * @param {number} subtotal
 * @param {number} totalGST
 * @returns {number} Grand total
 */
export function calcGrandTotal(subtotal, totalGST) {
  return (Number(subtotal) || 0) + (Number(totalGST) || 0);
}

/**
 * Format a number as Indian Rupee currency.
 * @param {number} amount - The amount to format
 * @returns {string} Formatted string like "₹1,23,456.00"
 */
export function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

/**
 * Generate an auto-incrementing invoice number.
 * Format: INV-YYYYMMDD-XXXX
 * @returns {string} Invoice number
 */
export function generateInvoiceNumber() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  return `INV-${year}${month}${day}-${random}`;
}

/**
 * Get today's date as an ISO date string (YYYY-MM-DD).
 * @returns {string} Today's date
 */
export function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
