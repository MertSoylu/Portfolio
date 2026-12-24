import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import { LanguageProvider, useLanguage } from '../../src/context/LanguageContext';
import Contact from '../../src/components/Contact';

vi.mock('@emailjs/browser', () => ({ default: { sendForm: vi.fn() } }));

const LanguageToggle = () => <button onClick={useLanguage().toggleLanguage}>toggle language</button>;

const fill = (values) =>
  Object.entries(values).forEach(([id, value]) =>
    fireEvent.change(document.getElementById(id), { target: { value } }),
  );
const submit = () => fireEvent.submit(document.querySelector('form'));
const VALID = {
  from_name: 'Ada',
  from_email: 'ada@example.com',
  subject: 'Internship',
  message: 'Hello, we have an opening.',
};

describe('contact form', () => {
  beforeEach(() => {
    localStorage.setItem('language', 'tr');
    emailjs.sendForm.mockReset().mockResolvedValue({ status: 200 });
    render(
      <LanguageProvider>
        <LanguageToggle />
        <Contact />
      </LanguageProvider>,
    );
  });

  it('explains every missing field in the site language and focuses the first one', () => {
    // noValidate yoksa tarayıcı araya girer ve uyarıyı kendi dilinde gösterir.
    expect(document.querySelector('form')).toHaveAttribute('novalidate');
    submit();

    expect(screen.getAllByRole('alert')).toHaveLength(4);
    const name = document.getElementById('from_name');
    expect(name).toHaveFocus();
    expect(name).toHaveAccessibleDescription('Lütfen adını yaz.');
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  it('translates visible errors when the language changes', () => {
    submit();
    fireEvent.click(screen.getByText('toggle language'));
    expect(screen.getByText('Name is required.')).toBeInTheDocument();
    expect(screen.queryByText('Lütfen adını yaz.')).not.toBeInTheDocument();
  });

  it('sends a valid message and drops the success note on the next invalid attempt', async () => {
    fill(VALID);
    submit();
    expect(await screen.findByText(/En kısa sürede sana döneceğim/)).toBeInTheDocument();
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);

    submit();
    expect(screen.queryByText(/En kısa sürede sana döneceğim/)).not.toBeInTheDocument();
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
  });

  it('points to email when sending fails', async () => {
    emailjs.sendForm.mockRejectedValue(new Error('offline'));
    fill(VALID);
    submit();
    expect(await screen.findByText(/doğrudan e-posta atabilirsin/)).toBeInTheDocument();
  });
});
