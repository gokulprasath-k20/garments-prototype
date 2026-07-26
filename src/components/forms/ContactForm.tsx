import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, MessageSquare } from 'lucide-react';
import { ContactFormData, ContactCategoryOption } from '../../types/form';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    contactInfo: '',
    category: 'General',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Full Name must be at least 2 characters.';
    }

    const trimmedContact = formData.contactInfo.trim();
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const cleanPhone = trimmedContact.replace(/[\s\-\+\(\)]/g, '');
    const hasPhone = /^\d{10,12}$/.test(cleanPhone);

    if (!trimmedContact) {
      newErrors.contactInfo = 'Phone or Email is required.';
    } else if (!hasEmail && !hasPhone) {
      newErrors.contactInfo = 'Please enter a valid 10-digit phone number or email address.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 5) {
      newErrors.message = 'Message must be at least 5 characters.';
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

  const handleReset = () => {
    setFormData({
      name: '',
      contactInfo: '',
      category: 'General',
      message: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-brand-gold/40 shadow-lg text-center space-y-6 animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-2xl font-bold text-brand-emerald">
            Message Received
          </h3>
          <p
            data-testid="contact-success-notice"
            className="text-sm font-semibold text-brand-emerald bg-brand-emerald-subtle p-4 rounded-xl border border-brand-emerald/20 shadow-sm"
          >
            Demo message received locally. No information was sent over the network.
          </p>
          <p className="text-xs text-brand-charcoal-muted pt-2">
            Thank you for reaching out to Aadhira Loom &amp; Lifestyle showroom prototype.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="py-3 px-6 rounded-lg bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal font-semibold uppercase tracking-wider text-xs shadow transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white p-8 rounded-2xl border border-brand-ivory-border shadow-md space-y-6">
      <div className="border-b border-brand-gold/30 pb-4 space-y-1">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-brand-gold" />
          <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
            Send Us a Message
          </h2>
        </div>
        <p className="text-xs text-brand-charcoal-muted">
          Have questions about our collections, custom orders, or showroom visits? Send us a inquiry.
        </p>
      </div>

      <div className="space-y-4 text-xs">
        {/* Full Name Field */}
        <div className="space-y-1">
          <label htmlFor="contact-name" className="font-semibold text-brand-charcoal block">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
            }}
            aria-invalid={!!errors.name}
            aria-errormessage="error-contact-name"
            placeholder="e.g. Priya Sundaram"
            className={`w-full p-3 bg-brand-ivory/40 border rounded-lg focus:outline-none focus:ring-1 ${
              errors.name
                ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                : 'border-brand-ivory-border focus:ring-brand-gold'
            }`}
          />
          {errors.name && (
            <span id="error-contact-name" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
              {errors.name}
            </span>
          )}
        </div>

        {/* Contact Info (Phone or Email) */}
        <div className="space-y-1">
          <label htmlFor="contact-info" className="font-semibold text-brand-charcoal block">
            Phone or Email Address *
          </label>
          <input
            id="contact-info"
            type="text"
            value={formData.contactInfo}
            onChange={(e) => {
              setFormData({ ...formData, contactInfo: e.target.value });
              if (errors.contactInfo) setErrors((prev) => ({ ...prev, contactInfo: '' }));
            }}
            aria-invalid={!!errors.contactInfo}
            aria-errormessage="error-contact-info"
            placeholder="e.g. +91 90000 00000 or hello@aadhiraloom.example"
            className={`w-full p-3 bg-brand-ivory/40 border rounded-lg focus:outline-none focus:ring-1 ${
              errors.contactInfo
                ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                : 'border-brand-ivory-border focus:ring-brand-gold'
            }`}
          />
          {errors.contactInfo && (
            <span id="error-contact-info" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
              {errors.contactInfo}
            </span>
          )}
        </div>

        {/* Inquiry Category */}
        <div className="space-y-1">
          <label htmlFor="contact-category" className="font-semibold text-brand-charcoal block">
            Inquiry Category *
          </label>
          <select
            id="contact-category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as ContactCategoryOption })}
            className="w-full p-3 bg-brand-ivory/40 border border-brand-ivory-border rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-gold"
          >
            <option value="General">General Inquiry</option>
            <option value="Tailoring">Custom Tailoring Consultation</option>
            <option value="Bulk Order">Bulk &amp; Festive Wedding Orders</option>
            <option value="Showroom Visit">Showroom Visit Appointment</option>
          </select>
        </div>

        {/* Message Textarea */}
        <div className="space-y-1">
          <label htmlFor="contact-message" className="font-semibold text-brand-charcoal block">
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={formData.message}
            onChange={(e) => {
              setFormData({ ...formData, message: e.target.value });
              if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
            }}
            aria-invalid={!!errors.message}
            aria-errormessage="error-contact-message"
            placeholder="How can our Salem showroom team assist you?"
            className={`w-full p-3 bg-brand-ivory/40 border rounded-lg focus:outline-none focus:ring-1 ${
              errors.message
                ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                : 'border-brand-ivory-border focus:ring-brand-gold'
            }`}
          />
          {errors.message && (
            <span id="error-contact-message" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
              {errors.message}
            </span>
          )}
        </div>

        {/* Prototype notice */}
        <div className="flex items-center gap-2 p-2.5 rounded-lg bg-brand-ivory text-brand-charcoal-muted text-[11px]">
          <ShieldCheck className="w-4 h-4 text-brand-emerald shrink-0" />
          <span>Interactive prototype notice: No information is transmitted over the network.</span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-lg bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal font-semibold uppercase tracking-wider text-xs shadow transition-colors flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          <span>Send Message</span>
        </button>
      </div>
    </form>
  );
};
