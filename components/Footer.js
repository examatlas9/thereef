import Link from 'next/link';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3
                className="text-amber-400 text-2xl font-bold mb-1"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                The Reef
              </h3>
              <p className="text-slate-500 text-xs tracking-[0.2em] uppercase">Rooftop Restaurant</p>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Ranchi's most breathtaking rooftop dining experience. Where every meal becomes a memory under the open sky.
            </p>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="text-amber-400 text-lg">&#9733;</span>
                ))}
              </div>
              <span className="text-white font-semibold">4.6</span>
              <span className="text-slate-500 text-sm">Google Rating</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/916299394359"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-xs font-semibold rounded-lg transition-all"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Quick Links
              <div className="w-8 h-0.5 bg-amber-500 mt-2"></div>
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/menu', label: 'Our Menu' },
                { href: '/services', label: 'Services' },
                { href: '/reservations', label: 'Book a Table' },
                { href: '/faq', label: 'FAQ' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-amber-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500/40 group-hover:bg-amber-400 transition-colors flex-shrink-0"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Contact Info
              <div className="w-8 h-0.5 bg-amber-500 mt-2"></div>
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-300 text-sm">Hotel Coral Grand, Purulia Rd</p>
                  <p className="text-slate-400 text-sm">Kantatoli, Ranchi</p>
                  <p className="text-slate-400 text-sm">Jharkhand - 834001</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-amber-400 flex-shrink-0" />
                <a
                  href="tel:+916299394359"
                  className="text-slate-300 hover:text-amber-400 text-sm transition-colors"
                >
                  +91 62993 94359
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-amber-400 flex-shrink-0" />
                <div>
                  <p className="text-slate-300 text-sm">Mon - Sun</p>
                  <p className="text-slate-400 text-sm">12:00 PM - 10:00 PM</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-amber-400 flex-shrink-0" />
                <a
                  href="mailto:info@thereefranchi.com"
                  className="text-slate-300 hover:text-amber-400 text-sm transition-colors"
                >
                  info@thereefranchi.com
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Opening Hours
              <div className="w-8 h-0.5 bg-amber-500 mt-2"></div>
            </h4>
            <ul className="space-y-3">
              {[
                { day: 'Mon - Thu', time: '12:00 PM - 10:00 PM' },
                { day: 'Fri - Sat', time: '12:00 PM - 11:00 PM' },
                { day: 'Sunday', time: '11:00 AM - 10:00 PM' },
                { day: 'Happy Hours', time: '3:00 PM - 6:00 PM' },
              ].map((item) => (
                <li key={item.day} className="flex justify-between gap-4">
                  <span className="text-slate-400 text-sm">{item.day}</span>
                  <span className="text-amber-400 text-sm font-medium whitespace-nowrap">{item.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <p className="text-amber-400 text-xs font-medium uppercase tracking-wide mb-1">Reservations</p>
              <p className="text-slate-300 text-sm">Walk-ins welcome.</p>
              <p className="text-slate-400 text-sm">Advance booking recommended for weekends.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} The Reef Rooftop Restaurant, Ranchi. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Hotel Coral Grand, Purulia Rd, Kantatoli, Ranchi, Jharkhand 834001
          </p>
        </div>
      </div>
    </footer>
  );
}
