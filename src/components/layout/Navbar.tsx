'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { brand } from '@/lib/brand';

const navLinks = brand.navigation;

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkAdminSession() {
      try {
        const response = await fetch('/api/auth/session', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Admin session check failed: ${response.status}`);

        const payload: unknown = await response.json();
        if (typeof payload !== 'object' || payload === null || !('isLoggedIn' in payload) || typeof payload.isLoggedIn !== 'boolean') {
          throw new Error('Admin session response was invalid.');
        }

        if (active) setIsAdminLoggedIn(payload.isLoggedIn);
      } catch (error) {
        if (active) setIsAdminLoggedIn(false);
        console.error('Unable to verify the admin session:', error);
      }
    }

    void checkAdminSession();
    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!mounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-12 h-full" />
      </header>
    );
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-background/80 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-12 h-full">
        <div className="flex justify-between h-full">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex-shrink-0 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
              aria-label={`${brand.name} — Home`}
            >
              <span className="text-xl font-bold tracking-tight text-text-primary">
                {brand.name.split(' ')[0]}
              </span>
              <span className="text-xl font-light tracking-tight text-text-muted hidden sm:inline">
                {brand.name.split(' ').slice(1).join(' ')}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:gap-1" role="navigation" aria-label="Main navigation">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3 ml-2 pl-4 border-l border-border">
              {isAdminLoggedIn && (
                <Link
                  href="/admin"
                  className="px-4 py-2.5 rounded-lg text-sm font-semibold text-text-secondary border border-border hover:bg-surface hover:text-text-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Admin Panel
                </Link>
              )}
              <ThemeToggle />
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-lg text-sm font-semibold text-text-inverse bg-brand-primary hover:bg-brand-primary-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {brand.cta.primary}
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close main menu' : 'Open main menu'}
            >
              {!isOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in" id="mobile-menu" role="navigation" aria-label="Mobile navigation">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-4 py-3 rounded-lg text-base font-medium text-text-secondary hover:text-text-primary hover:bg-surface transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              {isAdminLoggedIn && (
                <Link
                  href="/admin"
                  className="px-4 py-3 rounded-lg text-base font-semibold text-brand-primary hover:bg-surface transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  Admin Panel
                </Link>
              )}
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <ThemeToggle />
                <Link
                  href="/contact"
                  className="w-full text-center px-5 py-3 rounded-lg text-base font-semibold text-text-inverse bg-brand-primary hover:bg-brand-primary-hover transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {brand.cta.primary}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}