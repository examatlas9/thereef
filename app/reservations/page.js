'use client';
import { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, User, CheckCircle, ArrowRight } from 'lucide-react';

const timeSlots = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
  '9:00 PM', '9:30 PM',
];

export default function ReservationsPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '',
    guests: '2', occasion: '', specialRequests: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        setError('Something went wrong. Please call us at +91 62993 94359 to make a reservation.');
      }
    } catch {
      setError('Something went wrong. Please call us directly.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-slate-950 text-white min-h-screen flex items-center justify-center px-4 pt-24">
        <div className="max-w-lg w-full bg-slate-900 border border-green-500/30 rounded-3xl p-12 text-center">
          <CheckCircle size={70} className="text-green-400 mx-auto mb-6" />
          <h2
            className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Reservation Confirmed!
          </h2>
          <p className="text-slate-300 text-lg mb-2">
            Thank you, <span className="text-amber-400 font-semibold">{form.name}</span>!
          </p>
          <p className="text-slate-400 mb-8">
            We&apos;ve received your reservation request. Our team will confirm your booking shortly via call or WhatsApp.
          </p>
          <div className="bg-slate-800 rounded-2xl p-6 mb-8 text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Date:</span>
              <span className="text-white font-medium">{form.date}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Time:</span>
              <span className="text-white font-medium">{form.time}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Guests:</span>
              <span className="text-white font-medium">{form.guests} persons</span>
            </div>
            {form.occasion && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Occasion:</span>
                <span className="text-white font-medium">{form.occasion}</span>
              </div>
            )}
          </div>
          <div className="space-y-3">
            <a
              href="https://wa.me/916299394359"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all text-center"
            >
              Confirm via WhatsApp
            </a>
            <button
              onClick={() => {
                setSuccess(false);
                setForm({ name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '', specialRequests: '' });
              }}
              className="block w-full py-4 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl transition-all text-center"
            >
              Make Another Reservation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Hero */}
      <section className="relative py-36 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1621275471769-e6aa344546d5?w=1920)' }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Reservations</p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Reserve Your Table
          </h1>
          <p className="text-slate-300 text-xl">
            Secure your spot at Ranchi&apos;s most breathtaking rooftop restaurant. Weekend tables fill fast!
          </p>
        </div>
      </section>

      {/* Quick Contact Bar */}
      <div className="bg-amber-500 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-slate-950">
          <span className="font-medium">Prefer to book by phone?</span>
          <a href="tel:+916299394359" className="font-bold flex items-center gap-2 underline">
            <Phone size={16} /> +91 62993 94359
          </a>
          <span className="hidden sm:block">|</span>
          <a href="https://wa.me/916299394359" target="_blank" rel="noopener noreferrer" className="font-bold flex items-center gap-2 underline">
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12">
            <h2
              className="text-3xl font-bold text-white mb-8"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Book a Table Online
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Details */}
              <div>
                <h3 className="text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4">Your Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Full Name *</label>
                    <div className="relative">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Phone Number *</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-slate-300 text-sm font-medium mb-2">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Reservation Details */}
              <div>
                <h3 className="text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4">Reservation Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Date *</label>
                    <div className="relative">
                      <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="date"
                        required
                        min={today}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Time *</label>
                    <div className="relative">
                      <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                      <select
                        required
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                      >
                        <option value="" className="bg-slate-800">Select time</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t} className="bg-slate-800">{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Guests *</label>
                    <div className="relative">
                      <Users size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                      <select
                        required
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => (
                          <option key={g} value={String(g)} className="bg-slate-800">{g} {g === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                        <option value="10+" className="bg-slate-800">10+ Guests</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Occasion */}
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-3">Special Occasion</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {['Birthday', 'Anniversary', 'Date Night', 'Business Dinner', 'Family Gathering', 'Other'].map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setForm({ ...form, occasion: form.occasion === occ ? '' : occ })}
                      className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${
                        form.occasion === occ
                          ? 'bg-amber-500 border-amber-500 text-slate-950'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-amber-500/40'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">Special Requests</label>
                <textarea
                  rows={4}
                  placeholder="Any dietary requirements, special decorations, or other requests..."
                  value={form.specialRequests}
                  onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-lg group"
              >
                {loading ? (
                  <><span className="animate-spin w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full"></span> Processing...</>
                ) : (
                  <>Confirm Reservation <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>

              <p className="text-center text-slate-500 text-sm">
                By booking, you agree to our cancellation policy. For large groups (10+), please call us directly.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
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
