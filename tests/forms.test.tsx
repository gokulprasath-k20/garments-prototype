import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../src/context/LanguageContext';
import { CustomTailoringPage } from '../src/pages/CustomTailoringPage';
import { ContactPage } from '../src/pages/ContactPage';
import { TailoringForm } from '../src/components/forms/TailoringForm';
import { ContactForm } from '../src/components/forms/ContactForm';

describe('Milestone 3 - Custom Tailoring Page & Form', () => {
  it('renders CustomTailoringPage with 3-step booking, express shirt description, and fit preferences', () => {
    render(
      <MemoryRouter>
        <LanguageProvider>
          <CustomTailoringPage />
        </LanguageProvider>
      </MemoryRouter>
    );

    // 3-step experience check
    expect(screen.getByText('1. Choose Fabric')).toBeInTheDocument();
    expect(screen.getByText('2. Personalize Fit & Style')).toBeInTheDocument();
    expect(screen.getByText('3. Showroom Fitting')).toBeInTheDocument();

    // Key atelier descriptions
    expect(screen.getAllByText(/Express Shirt Tailoring/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/Fabric Selection Info/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/Measurement Consultation/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/Estimated Delivery/i)[0]).toBeInTheDocument();

    // Disclaimers check
    expect(screen.getAllByText(/subject to final showroom confirmation/i)[0]).toBeInTheDocument();
  });

  it('validates TailoringForm inputs and presents accessible error messages', () => {
    render(<TailoringForm />);

    const submitBtn = screen.getByRole('button', { name: /Submit Tailoring Appointment Request/i });
    fireEvent.click(submitBtn);

    const nameInput = screen.getByLabelText(/Full Name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Full Name must be at least 2 characters/i)).toBeInTheDocument();

    const phoneInput = screen.getByLabelText(/Phone Number/i);
    expect(phoneInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Mobile Phone is required/i)).toBeInTheDocument();

    const emailInput = screen.getByLabelText(/Email Address/i);
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Email address is required/i)).toBeInTheDocument();

    const dateInput = screen.getByLabelText(/Preferred Showroom Date & Time/i);
    expect(dateInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Please select a preferred date and time/i)).toBeInTheDocument();
  });

  it('submits TailoringForm locally and shows the exact required success notice', () => {
    render(<TailoringForm />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Siddharth V' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'siddharth@example.com' } });
    fireEvent.change(screen.getByLabelText(/Tailoring Service/i), { target: { value: 'Express Shirt' } });
    fireEvent.change(screen.getByLabelText(/Preferred Fit/i), { target: { value: 'Slim' } });
    fireEvent.change(screen.getByLabelText(/Fabric Source/i), { target: { value: 'Store Fabric' } });
    fireEvent.change(screen.getByLabelText(/Preferred Showroom Date & Time/i), { target: { value: '2026-08-10T11:00' } });
    fireEvent.change(screen.getByLabelText(/Special Fitting Notes/i), { target: { value: 'Slim collar taper.' } });

    const submitBtn = screen.getByRole('button', { name: /Submit Tailoring Appointment Request/i });
    fireEvent.click(submitBtn);

    // Exact required notice check
    expect(
      screen.getByText(
        'Demo tailoring appointment request recorded locally. Our Salem showroom team will verify details upon visit.'
      )
    ).toBeInTheDocument();

    expect(screen.getByText(/subject to final showroom confirmation/i)).toBeInTheDocument();
  });
});

describe('Milestone 3 - Contact Page & Form', () => {
  it('renders ContactPage with fictional Salem showroom details, hours card, map visual, and demo notice', () => {
    render(
      <MemoryRouter>
        <LanguageProvider>
          <ContactPage />
        </LanguageProvider>
      </MemoryRouter>
    );

    // Showroom details check
    expect(screen.getAllByText(/\+91 90000 00000/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/hello@aadhiraloom.example/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Demo Showroom, Salem, Tamil Nadu/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/10:00 AM – 9:00 PM \(Mon - Sun\)/i)).toBeInTheDocument();

    // Visual elements & placeholders check
    expect(screen.getAllByText(/Demo contact details/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/Store Operating Hours/i)).toBeInTheDocument();
    expect(screen.getByText(/Interactive Map Placeholder/i)).toBeInTheDocument();
    expect(screen.getByText(/Connect With Us \(Social Media Placeholders\)/i)).toBeInTheDocument();
  });

  it('validates ContactForm inputs and displays accessible error messages', () => {
    render(<ContactForm />);

    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);

    const nameInput = screen.getByLabelText(/Full Name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Full Name must be at least 2 characters/i)).toBeInTheDocument();

    const contactInput = screen.getByLabelText(/Phone or Email Address/i);
    expect(contactInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Phone or Email is required/i)).toBeInTheDocument();

    const messageInput = screen.getByLabelText(/Message/i);
    expect(messageInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Message must be at least 5 characters/i)).toBeInTheDocument();
  });

  it('submits ContactForm locally and shows the exact required success notice', () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Meera N' } });
    fireEvent.change(screen.getByLabelText(/Phone or Email Address/i), { target: { value: 'hello@aadhiraloom.example' } });
    fireEvent.change(screen.getByLabelText(/Inquiry Category/i), { target: { value: 'Bulk Order' } });
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Inquiring about bulk silk saree orders for upcoming event.' } });

    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);

    // Exact required notice check
    expect(
      screen.getByText('Demo message received locally. No information was sent over the network.')
    ).toBeInTheDocument();
  });
});
