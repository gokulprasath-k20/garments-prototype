import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../src/App';

// Mock window.scrollTo for JSDOM
window.scrollTo = vi.fn();

describe('Milestone 1 Core App Shell & Infrastructure', () => {
  it('renders brand name and navigation items', async () => {
    render(<App />);

    // Brand name check
    const brandElements = await screen.findAllByText(/Aadhira|ஆதிரா/i);
    expect(brandElements.length).toBeGreaterThan(0);

    // Footer notice check (Mandatory Zentrix prototype disclaimer)
    expect(
      screen.getByText(/Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store./i)
    ).toBeInTheDocument();
  });

  it('toggles language between English and Tamil', async () => {
    render(<App />);

    const taButtons = screen.getAllByRole('button', { name: /Switch to Tamil/i });
    expect(taButtons.length).toBeGreaterThan(0);
    fireEvent.click(taButtons[0]);

    // After switching to Tamil, Tamil text should appear
    const taElements = await screen.findAllByText(/முகப்பு|ஆதிரா/i);
    expect(taElements.length).toBeGreaterThan(0);

    const enButtons = screen.getAllByRole('button', { name: /Switch to English/i });
    expect(enButtons.length).toBeGreaterThan(0);
    fireEvent.click(enButtons[0]);

    // After switching back to English, English text should appear
    const enElements = await screen.findAllByText(/Home|Aadhira/i);
    expect(enElements.length).toBeGreaterThan(0);
  });
});
