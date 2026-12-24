import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DarkModeProvider, useDarkMode } from '../../src/context/DarkModeContext';
import { LanguageProvider, useLanguage } from '../../src/context/LanguageContext';
import { clearRateLimitState } from '../../src/utils/githubApi';
import { local, session } from '../../src/utils/storage';

const Preferences = () => {
  const { isDark, toggleDarkMode } = useDarkMode();
  const { language, toggleLanguage } = useLanguage();
  return (
    <>
      <button onClick={toggleDarkMode}>{isDark ? 'dark' : 'light'}</button>
      <button onClick={toggleLanguage}>{language}</button>
    </>
  );
};

// Tarayıcıda site verisi engellendiğinde window.localStorage'a dokunmak bile hata fırlatır.
describe('when the browser blocks site data', () => {
  const originals = {};

  beforeEach(() => {
    ['localStorage', 'sessionStorage'].forEach((name) => {
      originals[name] = Object.getOwnPropertyDescriptor(window, name);
      Object.defineProperty(window, name, {
        configurable: true,
        get() {
          throw new DOMException('Access is denied for this document.', 'SecurityError');
        },
      });
    });
  });

  afterEach(() => {
    Object.entries(originals).forEach(([name, descriptor]) =>
      Object.defineProperty(window, name, descriptor),
    );
  });

  it('theme and language still render and can be changed', () => {
    render(
      <DarkModeProvider>
        <LanguageProvider>
          <Preferences />
        </LanguageProvider>
      </DarkModeProvider>,
    );
    fireEvent.click(screen.getByText('dark'));
    expect(screen.getByText('light')).toBeInTheDocument();
    fireEvent.click(screen.getByText('en'));
    expect(screen.getByText('tr')).toBeInTheDocument();
  });

  it('storage helpers report failure instead of throwing', () => {
    [local, session].forEach((storage) => {
      expect(storage.get('key')).toBeNull();
      expect(storage.set('key', 'value')).toBe(false);
      expect(() => storage.remove('key')).not.toThrow();
    });
    expect(() => clearRateLimitState()).not.toThrow();
  });
});
