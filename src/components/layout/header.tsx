'use client';

import { useState, useCallback, memo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Route } from 'next';
import Image from "next/image";

interface NavigationItem {
  href: string;
  label: string;
}

/**
 * Main navigation header component
 * Provides responsive navigation with mobile menu support
 */
const Header = memo(() => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  // Check if current route is active (pathname doesn't include hash)
  const isActiveRoute = useCallback((href: string) => {
    if (pathname === '/' && href === '/#hero') return true;
    return pathname === href;
  }, [pathname]);

  // Route mapping for Next.js
  const getRouteByName = (name: string): Route => {
    const routes: Record<string, Route> = {
      'home': '/' as Route
    };
    return routes[name] || ('/' as Route);
  };

  // Navigation items - Home page sections
  const getNavigationRoutes = (): NavigationItem[] => {
    return [
      { href: '/#hero', label: 'Home' },
      { href: '/#features', label: 'Features' },
      { href: '/#how-it-works', label: 'How It Works' },
      { href: '/#testimonials', label: 'Testimonials' },
      { href: '/#cta', label: 'Get Started' }
    ];
  };

  const navigationItems = getNavigationRoutes();

  return (
    <header role="banner">
      <nav className="relative bg-white" role="navigation" aria-label="Main navigation">
        <div className="container mx-auto px-4">
          <div className="relative flex h-24 items-center">
            {/* Logo */}
            <Link className="inline-block transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-yellowGreen-500 focus:ring-offset-2 rounded" href={getRouteByName('home')} aria-label="Frequencii - Home">
              <Image
                className="h-10"
                src="/images/brand.svg"
                alt="Frequencii logo"
                width={150}
                height={40}
              />
            </Link>

            {/* Mobile menu button */}
            <button
              className="lg:hidden flex items-center justify-center min-h-[44px] min-w-[44px] h-11 w-11 ml-auto bg-gradient-to-b from-cyanGreen-800 to-cyan-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyanGreen-500 focus:ring-offset-2"
              onClick={toggleMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M3 5H21" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M3 12H21" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M3 19H21" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </button>

            {/* Desktop navigation */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center">
              {navigationItems.map((item, index) => (
                <Link
                  key={item.href}
                  className={`inline-block hover:text-yellowGreen-700 ${index < navigationItems.length - 1 ? 'mr-10' : ''} font-medium transition duration-200 focus:outline-none focus:underline ${isActiveRoute(item.href) ? 'text-yellowGreen-700' : ''}`}
                  href={item.href as Route}
                  aria-current={isActiveRoute(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>

          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`${mobileMenuOpen ? 'block' : 'hidden'} fixed top-0 left-0 bottom-0 w-5/6 max-w-md z-50`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-teal-800 opacity-70"
            onClick={closeMobileMenu}
            aria-hidden="true"
          ></div>

          {/* Menu panel */}
          <nav className="relative flex flex-col py-6 px-10 w-full h-full bg-white overflow-y-auto" role="navigation">
            {/* Header */}
            <div className="flex mb-auto items-center">
              <Link
                className="inline-block mr-auto"
                href={getRouteByName('home')}
                onClick={closeMobileMenu}
                aria-label="Frequencii - Home"
              >
                <Image
                  className="h-10"
                  src="/images/brand.svg"
                  alt="Frequencii logo"
                  width={150}
                  height={40}
                />
              </Link>
              <button
                className="p-2 focus:outline-none focus:ring-2 focus:ring-gray-500 rounded"
                onClick={closeMobileMenu}
                aria-label="Close mobile menu"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M6 18L18 6M6 6L18 18" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
            </div>

            {/* Navigation links */}
            <div className="py-12 mb-auto">
              <ul className="flex-col space-y-6" role="list">
                {navigationItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      className={`inline-block text-lg font-medium transition duration-200 focus:outline-none focus:underline ${isActiveRoute(item.href) ? 'text-yellowGreen-700' : 'text-black hover:text-yellowGreen-700'}`}
                      href={item.href as Route}
                      onClick={closeMobileMenu}
                      aria-current={isActiveRoute(item.href) ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </nav>
        </div>
      </nav>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;