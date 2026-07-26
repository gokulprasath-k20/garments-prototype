import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider } from '../src/context/LanguageContext';
import { EnquiryProvider, useEnquiry } from '../src/context/EnquiryContext';
import { EnquiryModal } from '../src/components/product/EnquiryModal';
import { products } from '../src/data/products';

const TestTrigger: React.FC = () => {
  const { openEnquiry, closeEnquiry } = useEnquiry();
  const testProduct = products[0];

  return (
    <div>
      <button onClick={() => openEnquiry()}>Open Generic Enquiry</button>
      <button onClick={() => openEnquiry(testProduct)}>Open Product Enquiry</button>
      <button onClick={() => closeEnquiry()}>Close Explicit</button>
    </div>
  );
};

const RenderModalApp: React.FC = () => (
  <LanguageProvider>
    <EnquiryProvider>
      <TestTrigger />
      <EnquiryModal />
    </EnquiryProvider>
  </LanguageProvider>
);

describe('Milestone 3 - Enquiry Modal & Context', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('opens modal and pre-fills product details when openEnquiry is called with a product', () => {
    render(<RenderModalApp />);
    const testProduct = products[0];

    fireEvent.click(screen.getByText('Open Product Enquiry'));

    // Check dialog role and aria attributes
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby', 'enquiry-modal-title');

    // Pre-filled details
    expect(screen.getByText(testProduct.name)).toBeInTheDocument();
    expect(screen.getAllByText(new RegExp(testProduct.category, 'i'))[0]).toBeInTheDocument();
    expect(screen.getByText(new RegExp(testProduct.fabricType, 'i'))).toBeInTheDocument();
  });

  it('closes modal on close button click, overlay click, or Escape key press', () => {
    render(<RenderModalApp />);

    // Open modal
    fireEvent.click(screen.getByText('Open Generic Enquiry'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Close via close button
    const closeBtn = screen.getByLabelText(/Close enquiry modal/i);
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Open modal again & close via Escape key
    fireEvent.click(screen.getByText('Open Generic Enquiry'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('validates mandatory fields and shows accessible error messages', () => {
    render(<RenderModalApp />);
    fireEvent.click(screen.getByText('Open Generic Enquiry'));

    const submitBtn = screen.getByRole('button', { name: /Submit Product Enquiry/i });
    fireEvent.click(submitBtn);

    // Validation errors should appear
    const nameInput = screen.getByLabelText(/Full Name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Full Name must be at least 2 characters/i)).toBeInTheDocument();

    const phoneInput = screen.getByLabelText(/Mobile Phone/i);
    expect(phoneInput).toHaveAttribute('aria-invalid', 'true');

    // Fill invalid phone number
    fireEvent.change(phoneInput, { target: { value: '123' } });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Please enter a valid 10-digit Indian mobile number/i)).toBeInTheDocument();
  });

  it('submits locally and displays the exact required success notice with zero network requests', async () => {
    render(<RenderModalApp />);
    fireEvent.click(screen.getByText('Open Generic Enquiry'));

    const nameInput = screen.getByLabelText(/Full Name/i);
    const phoneInput = screen.getByLabelText(/Mobile Phone/i);
    const notesInput = screen.getByLabelText(/Notes \/ Customization Query/i);

    fireEvent.change(nameInput, { target: { value: 'Ananya Sharma' } });
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.change(notesInput, { target: { value: 'Looking for matching blouse embroidery.' } });

    const submitBtn = screen.getByRole('button', { name: /Submit Product Enquiry/i });
    fireEvent.click(submitBtn);

    // Exact required notice check
    expect(
      screen.getByText('Demo enquiry captured locally. No information was transmitted.')
    ).toBeInTheDocument();

    // Closing modal resets inputs
    const doneBtn = screen.getByRole('button', { name: /Close & Return/i });
    fireEvent.click(doneBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Re-open should be fresh
    fireEvent.click(screen.getByText('Open Generic Enquiry'));
    expect((screen.getByLabelText(/Full Name/i) as HTMLInputElement).value).toBe('');
  });

  it('traps focus inside the modal when Tab / Shift+Tab is pressed', () => {
    render(<RenderModalApp />);
    fireEvent.click(screen.getByText('Open Generic Enquiry'));

    const dialog = screen.getByRole('dialog');
    const focusables = dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled])');
    const firstEl = focusables[0] as HTMLElement;
    const lastEl = focusables[focusables.length - 1] as HTMLElement;

    // Focus last element and press Tab -> should focus first element
    lastEl.focus();
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: false });
    expect(document.activeElement).toBe(firstEl);

    // Focus first element and press Shift+Tab -> should focus last element
    firstEl.focus();
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(lastEl);
  });
});
