'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/menu', label: 'Menu' },
  { href: '/services', label: 'Services' },
  { href: '/reservations', label: 'Book a Table' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/98 backdrop-blur-md shadow-2xl shadow-black/50'
          : 'bg-slate-950/80 backdrop-blur-sm'
      } border-b border-amber-900/30`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex flex-col">
              <span
                className="text-amber-400 text-xl font-bold tracking-wide leading-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                The Reef
              </span>
              <span className="text-slate-400 text-xs tracking-[0.2em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
                Rooftop Restaurant
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-md ${
                  pathname === link.href
                    ? 'text-amber-400 bg-amber-400/10'
                    : 'text-slate-300 hover:text-amber-400 hover:bg-slate-800/60'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+916299394359"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-all duration-200"
            >
              <Phone size={15} />
              <span>+91 62993 94359</span>
            </a>
            <Link
              href="/reservations"
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-amber-500/25"
            >
              Reserve a Table
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        } bg-slate-950 border-t border-slate-800`}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                pathname === link.href
                  ? 'text-amber-400 bg-amber-400/10'
                  : 'text-slate-300 hover:text-amber-400 hover:bg-slate-800'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 space-y-3 border-t border-slate-800">
            <a
              href="tel:+916299394359"
              className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white border border-slate-700 rounded-lg transition-all"
            >
              <Phone size={15} />
              Call: +91 62993 94359
            </a>
            <Link
              href="/reservations"
              className="block text-center px-4 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold rounded-lg transition-all"
            >
              Reserve a Table
            </Link>
            <a
              href="https://wa.me/916299394359"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-4 py-3 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold rounded-lg transition-all"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
