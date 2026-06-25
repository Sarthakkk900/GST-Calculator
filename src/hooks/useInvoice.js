'use client';

/**
 * useInvoice.js
 * Custom hook managing all invoice state: info, products, validation,
 * derived totals, toast notifications, and actions.
 */

import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import {
  calcTaxableAmount,
  calcGSTAmount,
  calcRowTotal,
  calcSubtotal,
  calcTotalGST,
  calcGrandTotal,
  generateInvoiceNumber,
  getTodayDate,
  formatCurrency,
} from '@/utils/calculations';

/** Default shape for a new product row */
function createEmptyProduct() {
  return {
    id: crypto.randomUUID(),
    name: '',
    quantity: '',
    price: '',
    gstPercent: 18,
  };
}

/**
 * Stable default invoice info for SSR.
 * Dynamic values (invoice number, date) are set client-side via useEffect
 * to avoid hydration mismatches from Math.random() and Date.
 */
function createDefaultInfo() {
  return {
    invoiceNumber: '',
    invoiceDate: '',
    customerName: '',
    customerPhone: '',
  };
}

export default function useInvoice() {
  // ── State ──────────────────────────────────────────────
  const [invoiceInfo, setInvoiceInfo] = useState(createDefaultInfo);
  const [products, setProducts] = useState(() => [createEmptyProduct()]);
  const [errors, setErrors] = useState({});
  const [toasts, setToasts] = useState([]);
  const toastTimeouts = useRef({});

  // ── Hydration-safe initialisation ─────────────────────
  // Set dynamic values only on the client after mount
  useEffect(() => {
    setInvoiceInfo((prev) => ({
      ...prev,
      invoiceNumber: prev.invoiceNumber || generateInvoiceNumber(),
      invoiceDate: prev.invoiceDate || getTodayDate(),
    }));
  }, []);

  // ── Toast helpers ──────────────────────────────────────
  const addToast = useCallback((message, type = 'success') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    // Auto-dismiss after 3 seconds
    toastTimeouts.current[id] = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      delete toastTimeouts.current[id];
    }, 3000);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    if (toastTimeouts.current[id]) {
      clearTimeout(toastTimeouts.current[id]);
      delete toastTimeouts.current[id];
    }
  }, []);

  // ── Validation ─────────────────────────────────────────
  const validate = useCallback((productsList) => {
    const newErrors = {};
    productsList.forEach((product, index) => {
      if (!product.name.trim()) {
        newErrors[`${index}-name`] = 'Product name is required';
      }
      if (product.quantity !== '' && Number(product.quantity) < 0) {
        newErrors[`${index}-quantity`] = 'Quantity cannot be negative';
      }
      if (product.price !== '' && Number(product.price) < 0) {
        newErrors[`${index}-price`] = 'Price cannot be negative';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, []);

  // ── Product actions ────────────────────────────────────
  const addProduct = useCallback(() => {
    setProducts((prev) => [...prev, createEmptyProduct()]);
    addToast('New product row added', 'info');
  }, [addToast]);

  const removeProduct = useCallback(
    (id) => {
      setProducts((prev) => {
        if (prev.length <= 1) {
          addToast('At least one product row is required', 'error');
          return prev;
        }
        const next = prev.filter((p) => p.id !== id);
        validate(next);
        return next;
      });
    },
    [addToast, validate]
  );

  const updateProduct = useCallback(
    (id, field, value) => {
      setProducts((prev) => {
        const next = prev.map((p) => {
          if (p.id !== id) return p;
          return { ...p, [field]: value };
        });
        validate(next);
        return next;
      });
    },
    [validate]
  );

  // ── Invoice info actions ───────────────────────────────
  const updateInvoiceInfo = useCallback((field, value) => {
    setInvoiceInfo((prev) => ({ ...prev, [field]: value }));
  }, []);

  // ── Reset ──────────────────────────────────────────────
  const resetInvoice = useCallback(() => {
    setInvoiceInfo(createDefaultInfo());
    setProducts([createEmptyProduct()]);
    setErrors({});
    addToast('Invoice has been reset', 'success');
  }, [addToast]);

  // ── Copy grand total ──────────────────────────────────
  const copyGrandTotal = useCallback(
    (grandTotal) => {
      const text = formatCurrency(grandTotal);
      navigator.clipboard
        .writeText(text)
        .then(() => addToast('Grand total copied to clipboard!', 'success'))
        .catch(() => addToast('Failed to copy', 'error'));
    },
    [addToast]
  );

  // ── Derived calculations (memoised) ───────────────────
  /** Per-product computed values */
  const computedProducts = useMemo(() => {
    return products.map((p) => {
      const taxable = calcTaxableAmount(p.quantity, p.price);
      const gst = calcGSTAmount(taxable, p.gstPercent);
      const total = calcRowTotal(taxable, gst);
      return { ...p, taxableAmount: taxable, gstAmount: gst, total };
    });
  }, [products]);

  const subtotal = useMemo(() => calcSubtotal(products), [products]);
  const totalGST = useMemo(() => calcTotalGST(products), [products]);
  const grandTotal = useMemo(
    () => calcGrandTotal(subtotal, totalGST),
    [subtotal, totalGST]
  );

  // ── Validation check for print/action ─────────────────
  const hasErrors = Object.keys(errors).length > 0;

  return {
    // State
    invoiceInfo,
    products: computedProducts,
    errors,
    toasts,
    hasErrors,

    // Derived
    subtotal,
    totalGST,
    grandTotal,

    // Actions
    addProduct,
    removeProduct,
    updateProduct,
    updateInvoiceInfo,
    resetInvoice,
    copyGrandTotal,
    removeToast,
    addToast,
  };
}
