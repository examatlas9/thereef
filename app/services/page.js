import Link from 'next/link';
import { ArrowRight, Utensils, Users, ShoppingBag, Car, Truck, Accessibility, Flame, Music, Star, Clock, Phone } from 'lucide-react';

export const metadata = {
  title: 'Services | The Reef Rooftop Restaurant Ranchi',
  description:
    'Discover all the services at The Reef Rooftop Restaurant Ranchi - dine-in, takeaway, delivery, private dining, catering, live music, and more.',
};

const services = [
  {
    icon: Utensils,
    title: 'Dine-In Experience',
    desc: 'Enjoy a full table-service dining experience on our stunning rooftop. Our attentive staff will ensure your evening is nothing short of extraordinary.',
    features: ['Rooftop open-air seating', 'Private dining room available', 'Table service', 'Outdoor lounge seating'],
    highlight: 'Most Popular',
  },
  {
    icon: Users,
    title: 'Private Dining & Events',
    desc: 'Planning a celebration? Our private dining room is perfect for birthdays, anniversaries, corporate dinners and intimate gatherings.',
    features: ['Dedicated private space', 'Customised menu', 'Special decor arrangements', 'AV equipment available'],
    highlight: 'Book in Advance',
  },
  {
    icon: ShoppingBag,
    title: 'Takeaway',
    desc: "Can't make it in? Bring The Reef home. Order your favourite dishes for takeaway with easy contactless pickup.",
    features: ['Same-day order', 'Eco-friendly packaging', 'No-contact pickup', 'Full menu available'],
    highlight: '',
  },
  {
    icon: Truck,
    title: 'Delivery',
    desc: 'Get The Reef experience delivered to your doorstep. We offer delivery within select areas of Ranchi.',
    features: ['Door-to-door delivery', 'No-contact delivery option', 'Live order tracking', 'Special delivery packaging'],
    highlight: '',
  },
  {
    icon: Car,
    title: 'Drive-Through',
    desc: 'In a hurry? Use our convenient drive-through service for quick pickups without getting out of your car.',
    features: ['Quick 15-minute turnaround', 'Pre-order online', 'Contactless payment', 'All weather service'],
    highlight: '',
  },
  {
    icon: Flame,
    title: 'Catering Services',
    desc: 'Bring the magic of The Reef to your venue. Our professional catering team is equipped for corporate events, weddings and large gatherings in Ranchi.',
    features: ['Customised menus', 'Professional service staff', 'Bar service included', 'Ranchi & nearby areas'],
    highlight: 'Premium',
  },
];

const highlights = [
  { icon: Flame, label: 'Cosy Fireplace', desc: 'Perfect winter ambiance' },
  { icon: Music, label: 'Live Music', desc: 'Weekends & special occasions' },
  { icon: Star, label: 'Happy Hour', desc: 'Daily 3:00 PM - 6:00 PM' },
  { icon: Accessibility, label: 'Fully Accessible', desc: 'Wheelchair-friendly premises' },
  { icon: Clock, label: 'Open Daily', desc: '12:00 PM - 10:00 PM' },
  { icon: Phone, label: 'Easy Booking', desc: 'Call or WhatsApp to reserve' },
];

export default function ServicesPage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Hero */}
      <section className="relative py-36 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1611520175743-30ff00129621?w=1920)' }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">What We Offer</p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Services
          </h1>
          <p className="text-slate-300 text-xl">
            From intimate dine-in experiences to full-service catering, we bring the finest hospitality to every occasion.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-amber-500/30 transition-all duration-300 relative group"
            >
              {s.highlight && (
                <span className="absolute top-6 right-6 px-3 py-1 bg-amber-500 text-slate-950 text-xs font-bold rounded-full">
                  {s.highlight}
                </span>
              )}
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition-colors">
                <s.icon size={28} className="text-amber-400" />
              </div>
              <h3
                className="text-white font-bold text-xl mb-3"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {s.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{s.desc}</p>
              <ul className="space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-slate-300 text-sm">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">Highlights</p>
            <h2
              className="text-4xl font-bold text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              The Reef Experience
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {highlights.map((h) => (
              <div key={h.label} className="text-center p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-amber-500/30 transition-all group">
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500/20 transition-colors">
                  <h.icon size={22} className="text-amber-400" />
                </div>
                <p className="text-white font-semibold text-sm mb-1">{h.label}</p>
                <p className="text-slate-500 text-xs">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessibility */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-slate-900 border border-amber-500/20 rounded-3xl p-10">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Accessibility size={32} className="text-amber-400" />
            </div>
            <div>
              <h2
                className="text-3xl font-bold text-white mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Accessible for Everyone
              </h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                At The Reef, we believe great dining should be accessible to all. Our premises are fully equipped to welcome guests of all abilities.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Wheelchair Car Park', desc: 'Dedicated accessible parking spaces available' },
                  { label: 'Accessible Seating', desc: 'Specially designed seating areas for wheelchair users' },
                  { label: 'Accessible Restrooms', desc: 'Fully equipped wheelchair-accessible toilet facilities' },
                ].map((item) => (
                  <div key={item.label} className="p-4 bg-slate-800 rounded-xl">
                    <p className="text-amber-400 font-semibold text-sm mb-2">&#10003; {item.label}</p>
                    <p className="text-slate-400 text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          Ready to Experience The Reef?
        </h2>
        <p className="text-slate-400 mb-8">Book a table, enquire about catering, or simply call us</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/reservations" className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2 group">
            Book a Table <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/contact" className="px-8 py-4 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2">
            Enquire About Catering
          </Link>
        </div>
      </section>
    </div>
  );
}
