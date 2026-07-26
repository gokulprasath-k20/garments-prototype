import React, { useState } from 'react';
import { Calendar, CheckCircle2, ShieldCheck, Scissors, AlertCircle } from 'lucide-react';
import {
  TailoringFormData,
  TailoringServiceOption,
  PreferredFitOption,
  FabricSourceOption,
} from '../../types/form';

export const TailoringForm: React.FC = () => {
  const [formData, setFormData] = useState<TailoringFormData>({
    fullName: '',
    phone: '',
    email: '',
    tailoringService: 'Express Shirt',
    preferredFit: 'Slim',
    fabricSource: 'Store Fabric',
    preferredDateTime: '',
    specialNotes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full Name must be at least 2 characters.';
    }

    const cleanPhone = formData.phone.replace(/[\s\-\+\(\)]/g, '');
    const isIndianPhone =
      /^[6-9]\d{9}$/.test(cleanPhone) ||
      /^91[6-9]\d{9}$/.test(cleanPhone) ||
      /^\d{10}$/.test(cleanPhone);
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile Phone is required.';
    } else if (!isIndianPhone) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.preferredDateTime) {
      newErrors.preferredDateTime = 'Please select a preferred date and time.';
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
      fullName: '',
      phone: '',
      email: '',
      tailoringService: 'Express Shirt',
      preferredFit: 'Slim',
      fabricSource: 'Store Fabric',
      preferredDateTime: '',
      specialNotes: '',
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
            Appointment Request Recorded
          </h3>
          <p
            data-testid="tailoring-success-notice"
            className="text-sm font-semibold text-brand-emerald bg-brand-emerald-subtle p-4 rounded-xl border border-brand-emerald/20 shadow-sm"
          >
            Demo tailoring appointment request recorded locally. Our Salem showroom team will verify details upon visit.
          </p>
          <p className="text-xs text-brand-charcoal-muted pt-2">
            Note: All appointment dates and time slots are <span className="font-semibold text-brand-charcoal">subject to final showroom confirmation</span> upon arrival at our Salem branch.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="py-3 px-6 rounded-lg bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal font-semibold uppercase tracking-wider text-xs shadow transition-colors"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white p-8 rounded-2xl border border-brand-ivory-border shadow-md space-y-6">
      <div className="border-b border-brand-gold/30 pb-4 space-y-1">
        <div className="flex items-center gap-2">
          <Scissors className="w-5 h-5 text-brand-gold" />
          <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
            Book Tailoring Appointment
          </h2>
        </div>
        <p className="text-xs text-brand-charcoal-muted">
          Schedule a master measurement &amp; consultation session at our Salem showroom.
        </p>
      </div>

      <div className="space-y-4 text-xs">
        {/* Name Input */}
        <div className="space-y-1">
          <label htmlFor="tailoring-fullname" className="font-semibold text-brand-charcoal block">
            Full Name *
          </label>
          <input
            id="tailoring-fullname"
            type="text"
            value={formData.fullName}
            onChange={(e) => {
              setFormData({ ...formData, fullName: e.target.value });
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
            }}
            aria-invalid={!!errors.fullName}
            aria-errormessage="error-tailoring-fullName"
            placeholder="e.g. Ramesh Kumar"
            className={`w-full p-3 bg-brand-ivory/40 border rounded-lg focus:outline-none focus:ring-1 ${
              errors.fullName
                ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                : 'border-brand-ivory-border focus:ring-brand-gold'
            }`}
          />
          {errors.fullName && (
            <span id="error-tailoring-fullName" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
              {errors.fullName}
            </span>
          )}
        </div>

        {/* Contact Info (Phone & Email) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="tailoring-phone" className="font-semibold text-brand-charcoal block">
              Phone Number *
            </label>
            <input
              id="tailoring-phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
              }}
              aria-invalid={!!errors.phone}
              aria-errormessage="error-tailoring-phone"
              placeholder="+91 98765 43210"
              className={`w-full p-3 bg-brand-ivory/40 border rounded-lg focus:outline-none focus:ring-1 ${
                errors.phone
                  ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                  : 'border-brand-ivory-border focus:ring-brand-gold'
              }`}
            />
            {errors.phone && (
              <span id="error-tailoring-phone" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
                {errors.phone}
              </span>
            )}
          </div>

          <div className="space-y-1">
            <label htmlFor="tailoring-email" className="font-semibold text-brand-charcoal block">
              Email Address *
            </label>
            <input
              id="tailoring-email"
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              aria-invalid={!!errors.email}
              aria-errormessage="error-tailoring-email"
              placeholder="ramesh@example.com"
              className={`w-full p-3 bg-brand-ivory/40 border rounded-lg focus:outline-none focus:ring-1 ${
                errors.email
                  ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                  : 'border-brand-ivory-border focus:ring-brand-gold'
              }`}
            />
            {errors.email && (
              <span id="error-tailoring-email" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        {/* Service Type & Fit Preference */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="tailoring-service" className="font-semibold text-brand-charcoal block">
              Tailoring Service *
            </label>
            <select
              id="tailoring-service"
              value={formData.tailoringService}
              onChange={(e) => setFormData({ ...formData, tailoringService: e.target.value as TailoringServiceOption })}
              className="w-full p-3 bg-brand-ivory/40 border border-brand-ivory-border rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-gold"
            >
              <option value="Express Shirt">Express Shirt</option>
              <option value="Wedding Suit">Wedding Suit</option>
              <option value="Traditional Silk Dhoti/Kurta">Traditional Silk Dhoti/Kurta</option>
              <option value="Custom Blouse">Custom Blouse</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="tailoring-fit" className="font-semibold text-brand-charcoal block">
              Preferred Fit *
            </label>
            <select
              id="tailoring-fit"
              value={formData.preferredFit}
              onChange={(e) => setFormData({ ...formData, preferredFit: e.target.value as PreferredFitOption })}
              className="w-full p-3 bg-brand-ivory/40 border border-brand-ivory-border rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-gold"
            >
              <option value="Slim">Slim Fit</option>
              <option value="Regular">Regular Fit</option>
              <option value="Comfort">Comfort Fit</option>
            </select>
          </div>
        </div>

        {/* Fabric Source & Showroom Date/Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="tailoring-source" className="font-semibold text-brand-charcoal block">
              Fabric Source *
            </label>
            <select
              id="tailoring-source"
              value={formData.fabricSource}
              onChange={(e) => setFormData({ ...formData, fabricSource: e.target.value as FabricSourceOption })}
              className="w-full p-3 bg-brand-ivory/40 border border-brand-ivory-border rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-gold"
            >
              <option value="Store Fabric">Store Fabric (Select in showroom)</option>
              <option value="Own Fabric">Own Fabric (Bring your material)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="tailoring-datetime" className="font-semibold text-brand-charcoal block">
              Preferred Showroom Date &amp; Time *
            </label>
            <input
              id="tailoring-datetime"
              type="datetime-local"
              value={formData.preferredDateTime}
              onChange={(e) => {
                setFormData({ ...formData, preferredDateTime: e.target.value });
                if (errors.preferredDateTime) setErrors((prev) => ({ ...prev, preferredDateTime: '' }));
              }}
              aria-invalid={!!errors.preferredDateTime}
              aria-errormessage="error-tailoring-datetime"
              className={`w-full p-3 bg-brand-ivory/40 border rounded-lg focus:outline-none focus:ring-1 ${
                errors.preferredDateTime
                  ? 'border-red-500 focus:ring-red-500 bg-red-50/50'
                  : 'border-brand-ivory-border focus:ring-brand-gold'
              }`}
            />
            {errors.preferredDateTime && (
              <span id="error-tailoring-datetime" role="alert" className="text-red-600 font-medium text-[11px] block mt-0.5">
                {errors.preferredDateTime}
              </span>
            )}
          </div>
        </div>

        {/* Special Fitting Notes */}
        <div className="space-y-1">
          <label htmlFor="tailoring-notes" className="font-semibold text-brand-charcoal block">
            Special Fitting Notes / Collar &amp; Sleeve Preferences
          </label>
          <textarea
            id="tailoring-notes"
            rows={3}
            value={formData.specialNotes}
            onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
            placeholder="Mention any custom design instructions, lapel style, cuff preferences, or urgency..."
            className="w-full p-3 bg-brand-ivory/40 border border-brand-ivory-border rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-gold"
          />
        </div>

        {/* Disclaimers Box */}
        <div className="space-y-2 pt-2">
          <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px]">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>All requested dates and appointment times are <strong>subject to final showroom confirmation</strong> upon arrival.</span>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-brand-ivory text-brand-charcoal-muted text-[11px]">
            <ShieldCheck className="w-4 h-4 text-brand-emerald shrink-0" />
            <span>Interactive prototype notice: All requests are stored locally. Zero network transmission.</span>
          </div>
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-lg bg-brand-gold hover:bg-brand-gold-hover text-brand-charcoal font-semibold uppercase tracking-wider text-xs shadow transition-colors flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Submit Tailoring Appointment Request</span>
        </button>
      </div>
    </form>
  );
};
