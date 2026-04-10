'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  Star,
  Clock,
  Music,
  Flame,
  Wine,
  Coffee,
  Utensils,
  ArrowRight,
  Award,
  Accessibility,
} from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Food Blogger, Ranchi',
    text: 'The Reef is simply magical! The rooftop setting with string lights made our anniversary dinner absolutely unforgettable. The cocktails were divine and the North Indian cuisine simply exquisite. Best restaurant in Ranchi, hands down!',
    rating: 5,
    avatar: 'PS',
  },
  {
    name: 'Anjali Mehta',
    role: 'Verified Google Review',
    text: 'Came here for a bachelorette dinner and everyone was blown away! The rooftop view of Ranchi at night is breathtaking. The wine selection is excellent and the staff is so attentive and warm. Already planning our next visit!',
    rating: 5,
    avatar: 'AM',
  },
  {
    name: 'Kavita Rao',
    role: 'Regular Guest',
    text: 'A hidden gem in Ranchi! The fireplace in winter, the live music on weekends - it creates such a romantic and cozy atmosphere. Their vegan options are surprisingly thoughtful, and the desserts are to die for!',
    rating: 5,
    avatar: 'KR',
  },
];

const features = [
  { icon: Star, label: '4.6 Google Rating', desc: '500+ Happy Guests' },
  { icon: Music, label: 'Live Music', desc: 'Weekends & Special Events' },
  { icon: Flame, label: 'Cozy Fireplace', desc: 'Perfect for Winters' },
  { icon: Wine, label: 'Premium Bar', desc: 'Cocktails, Wine & Spirits' },
  { icon: Utensils, label: 'Rooftop Dining', desc: 'Open-air Experience' },
  { icon: Accessibility, label: 'Fully Accessible', desc: 'Wheelchair Friendly' },
];

const menuHighlights = [
  {
    category: 'Starters & Snacks',
    desc: 'Crispy starters, small plates & quick bites crafted to tantalize your palate',
    image: 'https://images.unsplash.com/photo-1611520175743-30ff00129621?w=600',
    tag: 'Fan Favourite',
  },
  {
    category: 'Main Course',
    desc: 'Authentic North Indian classics & international dishes made with organic ingredients',
    image: 'https://images.unsplash.com/photo-1643879397174-4f10ac503566?w=600',
    tag: "Chef's Special",
  },
  {
    category: 'Cocktails & Bar',
    desc: 'Handcrafted cocktails, premium spirits, fine wines & craft beers for every taste',
    image: 'https://images.pexels.com/photos/29006837/pexels-photo-29006837.jpeg?w=600',
    tag: 'Happy Hours 3-6 PM',
  },
  {
    category: 'Desserts',
    desc: 'Indulgent desserts, artisan coffees & premium teas to end your meal perfectly',
    image: 'https://images.pexels.com/photos/36694457/pexels-photo-36694457.jpeg?w=600',
    tag: 'Must Try',
  },
];

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?w=800', alt: 'Rooftop View at The Reef Restaurant Ranchi' },
  { src: 'https://images.unsplash.com/photo-1621275471769-e6aa344546d5?w=800', alt: 'Night Dining Ambiance at The Reef' },
  { src: 'https://images.unsplash.com/photo-1756397391675-dce7c5faf9cc?w=800', alt: 'Rooftop Lounge The Reef' },
  { src: 'https://images.unsplash.com/photo-1643879397174-4f10ac503566?w=800', alt: 'Fine Dining Cuisine at The Reef' },
  { src: 'https://images.pexels.com/photos/29006837/pexels-photo-29006837.jpeg?w=800', alt: 'Cocktails at The Reef Rooftop Bar' },
  { src: 'https://images.pexels.com/photos/35420084/pexels-photo-35420084.jpeg?w=800', alt: 'Culinary Artistry at The Reef' },
];

export default function HomePage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?w=1920)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-transparent to-slate-950/30" />

        {/* Google Rating Badge */}
        <div className="absolute top-32 right-4 sm:right-8 lg:right-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 hidden sm:block">
          <div className="flex items-center gap-1 mb-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
            ))}
          </div>
          <p className="text-white font-bold text-2xl leading-none">4.6</p>
          <p className="text-slate-300 text-xs mt-1">Google Rating</p>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full mb-6">
            <MapPin size={14} className="text-amber-400" />
            <span className="text-amber-400 text-sm font-medium">Hotel Coral Grand, Ranchi</span>
          </div>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Ranchi&apos;s Most{' '}
            <span className="text-amber-400 italic">Breathtaking</span>
            <br />
            Rooftop Dining
          </h1>

          <p className="text-xl sm:text-2xl text-slate-300 mb-4 font-light leading-relaxed max-w-3xl mx-auto">
            Savour extraordinary flavours under the open sky at The Reef - where every meal becomes a cherished memory.
          </p>

          <p className="text-slate-400 text-sm mb-12 flex items-center justify-center gap-6 flex-wrap">
            <span className="flex items-center gap-1.5"><Clock size={14} className="text-amber-400" /> Open Daily 12 PM - 10 PM</span>
            <span className="flex items-center gap-1.5"><Music size={14} className="text-amber-400" /> Live Music on Weekends</span>
            <span className="flex items-center gap-1.5"><Wine size={14} className="text-amber-400" /> Happy Hours 3-6 PM</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reservations"
              className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-lg transition-all duration-200 shadow-xl shadow-amber-500/30 flex items-center justify-center gap-2 group"
            >
              Reserve Your Table
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/916299394359"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl text-lg transition-all duration-200 shadow-xl shadow-green-500/20 flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
            <a
              href="tel:+916299394359"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-xl text-lg transition-all duration-200 backdrop-blur-sm flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent"></div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-amber-500 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '4.6 Stars', label: 'Google Rating' },
              { value: '500+', label: 'Happy Guests Monthly' },
              { value: '50+', label: 'Menu Items' },
              { value: '12-10 PM', label: 'Open Daily' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-slate-950 font-bold text-2xl sm:text-3xl" style={{ fontFamily: 'Playfair Display, serif' }}>{stat.value}</p>
                <p className="text-slate-900/70 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SNIPPET */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">About The Reef</p>
            <h2
              className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Where Ranchi
              <br />
              <span className="text-amber-400 italic">Meets the Sky</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Nestled atop the prestigious Hotel Coral Grand on Purulia Road, The Reef Rooftop Restaurant is Ranchi&apos;s most iconic open-air dining destination.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              We offer a polished yet relaxed lounge experience, blending the best of North Indian cuisine with international flavours - all set against the stunning skyline of Jharkhand&apos;s capital. From intimate dinners to vibrant celebrations, every moment at The Reef is crafted to be extraordinary.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: 'North Indian Cuisine', icon: '🍛' },
                { label: 'International Dishes', icon: '🌍' },
                { label: 'Vegan & Vegetarian', icon: '🌱' },
                { label: 'Organic Ingredients', icon: '🌿' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded-lg">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-slate-300 text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-lg transition-all group"
            >
              Our Story
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden h-[500px] relative shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1756397391675-dce7c5faf9cc?w=800"
                alt="The Reef Rooftop Restaurant Ranchi Ambiance"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-amber-500 rounded-2xl p-6 shadow-2xl">
              <Award size={32} className="text-slate-950 mb-2" />
              <p className="text-slate-950 font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>Best Rooftop</p>
              <p className="text-slate-900/70 text-sm">Restaurant in Ranchi</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-16 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">Why Choose Us</p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              An Experience Like No Other
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {features.map((f) => (
              <div
                key={f.label}
                className="flex flex-col items-center text-center p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-amber-500/40 hover:bg-slate-800/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-amber-500/10 rounded-xl mb-4 group-hover:bg-amber-500/20 transition-colors">
                  <f.icon size={24} className="text-amber-400" />
                </div>
                <p className="text-white font-semibold text-sm mb-1">{f.label}</p>
                <p className="text-slate-500 text-xs">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU HIGHLIGHTS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">Our Offerings</p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Curated for Every Craving
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From hearty North Indian classics to international cuisine, handcrafted cocktails to decadent desserts - we have it all.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuHighlights.map((item) => (
            <div
              key={item.category}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-amber-500/30 transition-all duration-300 shadow-lg hover:shadow-amber-500/10"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.category}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 bg-amber-500 text-slate-950 text-xs font-bold rounded-full">
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <h3
                  className="text-white font-bold text-lg mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {item.category}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 border border-amber-500/50 hover:border-amber-500 text-amber-400 hover:text-amber-300 font-semibold rounded-xl transition-all group"
          >
            View Full Menu
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">Gallery</p>
            <h2
              className="text-4xl font-bold text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              A Feast for the Eyes
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className={`relative overflow-hidden rounded-2xl group ${idx === 0 ? 'row-span-2' : ''}`}
                style={{ height: idx === 0 ? '460px' : '220px' }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/30 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">Testimonials</p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={20} className="text-amber-400 fill-amber-400" />
            ))}
            <span className="text-white font-bold ml-2">4.6/5</span>
            <span className="text-slate-400 text-sm">on Google Reviews</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-amber-500/30 transition-all duration-300 relative"
            >
              <div className="absolute top-4 right-6 text-amber-500/20 text-7xl font-serif leading-none">&quot;</div>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-slate-950 font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section className="relative py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1621275471769-e6aa344546d5?w=1920)' }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Make a Reservation</p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Reserve Your Table at{' '}
            <span className="text-amber-400 italic">The Reef</span>
          </h2>
          <p className="text-slate-300 text-xl mb-10">
            Join us for lunch, dinner or a special celebration. Advance booking recommended for weekends and festive occasions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reservations"
              className="w-full sm:w-auto px-10 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-lg transition-all shadow-xl shadow-amber-500/30 flex items-center justify-center gap-2 group"
            >
              Book a Table Online
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+916299394359"
              className="w-full sm:w-auto px-10 py-4 border-2 border-white/40 hover:border-white/70 text-white font-bold rounded-xl text-lg transition-all flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call: +91 62993 94359
            </a>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Find Us</p>
            <h2
              className="text-4xl font-bold text-white mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Visit The Reef in Ranchi
            </h2>
            <div className="space-y-4 mb-8">
              <div className="flex gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl">
                <MapPin className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-white font-medium">Address</p>
                  <p className="text-slate-400 text-sm mt-1">Hotel Coral Grand, Purulia Road, Opposite Audi Showroom, Kantatoli, Ranchi, Jharkhand - 834001</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl">
                <Clock className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-white font-medium">Opening Hours</p>
                  <p className="text-slate-400 text-sm mt-1">Open Daily: 12:00 PM - 10:00 PM</p>
                  <p className="text-amber-400 text-sm">Happy Hours: 3:00 PM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl">
                <Phone className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-white font-medium">Reservations</p>
                  <a href="tel:+916299394359" className="text-amber-400 hover:text-amber-300 text-sm mt-1 block">+91 62993 94359</a>
                  <a href="https://wa.me/916299394359" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 text-sm block">WhatsApp: +91 62993 94359</a>
                </div>
              </div>
            </div>
            <a
              href="https://maps.app.goo.gl/JAJ4Mq3gQbEePvLUA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white font-semibold rounded-xl transition-all"
            >
              <MapPin size={16} />
              Get Directions on Google Maps
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-2xl h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14646.0!2d85.3!3d23.34!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e14a2ec55a1b%3A0x2e99b9e0d3bc6f19!2sHotel%20Coral%20Grand!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Reef Rooftop Restaurant Location Map"
            />
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/916299394359"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transition-all hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
