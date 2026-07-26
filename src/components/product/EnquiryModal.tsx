import React, { useState, useEffect, useRef } from 'react';
import { useEnquiry } from '../../context/EnquiryContext';
import { useLanguage } from '../../context/LanguageContext';
import { X, MessageSquare, CheckCircle, ShieldCheck, Tag } from 'lucide-react';

export const EnquiryModal: React.FC = () => {
  const { isOpen, selectedProduct, closeEnquiry } = useEnquiry();
  const { language } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string; notes?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Reset form when modal opens or closes
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      setFullName('');
      setPhone('');
      setNotes('');
      setErrors({});
      setIsSubmitted(false);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
    }
  }, [isOpen]);

  // Focus trap & Escape key handler
  useEffect(() => {
    if (!isOpen) return;

    // Focus the first input or modal container on open
    const timer = setTimeout(() => {
      if (modalRef.current) {
        const firstFocusable = modalRef.current.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        firstFocusable?.focus();
      }
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeEnquiry();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeEnquiry]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: { fullName?: string; phone?: string; notes?: string } = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      newErrors.fullName = 'Full Name must be at least 2 characters.';
    }

    const cleanPhone = phone.replace(/[\s\-\+\(\)]/g, '');
    const isIndianPhone = /^[6-9]\d{9}$/.test(cleanPhone) || (/^91[6-9]\d{9}$/.test(cleanPhone)) || (/^\d{10}$/.test(cleanPhone));
    if (!phone.trim()) {
      newErrors.phone = 'Mobile phone number is required.';
    } else if (!isIndianPhone) {
      newErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!notes.trim()) {
      newErrors.notes = 'Notes/Message is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  const handleClose = () => {
    setFullName('');
    setPhone('');
    setNotes('');
    setErrors({});
    setIsSubmitted(false);
    closeEnquiry();
  };

  const productName = selectedProduct
    ? (language === 'ta' && selectedProduct.nameTa ? selectedProduct.nameTa : selectedProduct.name)
    : undefined;

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white text-brand-charcoal rounded-2xl max-w-lg w-full shadow-2xl border border-brand-gold/40 overflow-hidden transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-brand-emerald text-brand-ivory p-5 flex items-center justify-between border-b border-brand-gold/30">
          <div className="flex items-center gap-3">
            <MessageSquare className="w-5 h-5 text-brand-gold" />
            <h2 id="enquiry-modal-title" className="font-serif text-xl font-bold text-brand-gold">
              {selectedProduct ? 'Garment Enquiry' : 'Showroom Enquiry'}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-full text-brand-ivory/80 hover:text-brand-gold hover:bg-brand-emerald-dark transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold"
            aria-label="Close enquiry modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-brand-emerald">
                Enquiry Recorded
              </h3>
              <p
                data-testid="enquiry-success-notice"
                className="text-sm font-semibold text-brand-emerald bg-brand-emerald-subtle p-3.5 rounded-xl border border-brand-emerald/20 shadow-sm"
              >
                Demo enquiry captured locally. No information was transmitted.
              </p>
              {selectedProduct && (
                <p className="text-xs text-brand-charcoal-muted">
                  Enquiry ID for <span className="font-semibold text-brand-charcoal">{productName}</span> recorded.
                </p>
              )}
              <button
                onClick={handleClose}
                className="w-full py-3 px-6 rounded-lg bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal font-semibold uppercase tracking-wider text-xs shadow transition-colors"
              >
                Close &amp; Return
              </button>
            </div>
          ) : (
            <>
              {/* Product Info Pre-fill Box */}
              {selectedProduct && (
                <div className="bg-brand-ivory/80 p-4 rounded-xl border border-brand-ivory-border space-y-2 text-xs">
                  <div className="flex items-center justify-between border-b border-brand-gold/20 pb-2">
                    <span className="font-bold text-brand-emerald uppercase tracking-wide flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5 text-brand-gold" />
                      {selectedProduct.category}
                    </span>
                    <span className="font-bold text-brand-emerald text-sm">
                      {formatPrice(selectedProduct.price)}
                    </span>
                  </div>
                  <div className="font-serif text-base font-bold text-brand-charcoal">
                    {productName}
                  </div>
                  <div className="text-brand-charcoal-muted flex justify-between">
                    <span><strong>Fabric:</strong> {selectedProduct.fabricType}</span>
                    {selectedProduct.weave && <span><strong>Weave:</strong> {selectedProduct.weave}</span>}
                  </div>
                </div>
              )}

              {/* Enquiry Form */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
                {/* Full Name Input */}
                <div className="space-y-1">
                  <label htmlFor="enquiry-fullname" className="font-semibold text-brand-charcoal block">
                    Full Name *
                  </label>
                  <input
                    id="enquiry-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    aria-invalid={!!errors.fullName}
                    aria-errormessage="error-fullName"
                    placeholder="e.g. Ananya Raman"
                    className={`w-full p-2.5 bg-brand-ivory/50 border rounded-lg focus:outline-none focus:ring-1 ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                        : 'border-brand-ivory-border focus:ring-brand-gold'
                    }`}
                  />
                  {errors.fullName && (
                    <span id="error-fullName" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                {/* Mobile Phone Input */}
                <div className="space-y-1">
                  <label htmlFor="enquiry-phone" className="font-semibold text-brand-charcoal block">
                    Mobile Phone *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={!!errors.phone}
                    aria-errormessage="error-phone"
                    placeholder="10-digit Indian mobile number (e.g. 9876543210)"
                    className={`w-full p-2.5 bg-brand-ivory/50 border rounded-lg focus:outline-none focus:ring-1 ${
                      errors.phone
                        ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                        : 'border-brand-ivory-border focus:ring-brand-gold'
                    }`}
                  />
                  {errors.phone && (
                    <span id="error-phone" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
                      {errors.phone}
                    </span>
                  )}
                </div>

                {/* Notes / Message Input */}
                <div className="space-y-1">
                  <label htmlFor="enquiry-notes" className="font-semibold text-brand-charcoal block">
                    Notes / Customization Query *
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
                    }}
                    aria-invalid={!!errors.notes}
                    aria-errormessage="error-notes"
                    placeholder="Specify color preferences, customization needs, or fitting questions..."
                    className={`w-full p-2.5 bg-brand-ivory/50 border rounded-lg focus:outline-none focus:ring-1 ${
                      errors.notes
                        ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                        : 'border-brand-ivory-border focus:ring-brand-gold'
                    }`}
                  />
                  {errors.notes && (
                    <span id="error-notes" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
                      {errors.notes}
                    </span>
                  )}
                </div>

                {/* Disclaimer */}
                <div className="flex items-center gap-2 p-2.5 rounded bg-brand-ivory text-brand-charcoal-muted text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-brand-emerald shrink-0" />
                  <span>Interactive prototype notice: All submissions are local only. Zero external network calls.</span>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-lg bg-brand-emerald hover:bg-brand-emerald-dark text-brand-ivory font-semibold uppercase tracking-wider text-xs shadow transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Submit Product Enquiry</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
