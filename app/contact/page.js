'use client';
import { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess(true);
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setError('Something went wrong. Please call us directly at +91 62993 94359');
      }
    } catch {
      setError('Something went wrong. Please call us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Hero */}
      <section className="py-36 px-4 text-center bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="pt-4 max-w-3xl mx-auto">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Get in Touch</p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Contact Us
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            We&apos;d love to hear from you. Reach out for reservations, event enquiries, or just to say hello!
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2
                className="text-3xl font-bold text-white mb-2"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Reach Out to Us
              </h2>
              <p className="text-slate-400">We typically respond within a few hours during business hours.</p>
            </div>

            {[
              {
                icon: MapPin,
                title: 'Visit Us',
                lines: [
                  'Hotel Coral Grand, Purulia Rd',
                  'Opposite Audi Showroom, Kantatoli',
                  'Ranchi, Jharkhand - 834001',
                ],
                link: { href: 'https://maps.app.goo.gl/JAJ4Mq3gQbEePvLUA', label: 'Get Directions' },
              },
              {
                icon: Phone,
                title: 'Call or WhatsApp',
                lines: ['+91 62993 94359'],
                link: { href: 'tel:+916299394359', label: 'Call Now' },
                link2: { href: 'https://wa.me/916299394359', label: 'WhatsApp Us' },
              },
              {
                icon: Clock,
                title: 'Opening Hours',
                lines: ['Mon - Thu: 12:00 PM - 10:00 PM', 'Fri - Sat: 12:00 PM - 11:00 PM', 'Sunday: 11:00 AM - 10:00 PM'],
                note: 'Happy Hours: 3:00 PM - 6:00 PM',
              },
              {
                icon: Mail,
                title: 'Email',
                lines: ['info@thereefranchi.com'],
                link: { href: 'mailto:info@thereefranchi.com', label: 'Send Email' },
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-5 bg-slate-900 border border-slate-800 rounded-2xl hover:border-amber-500/30 transition-all">
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon size={22} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-2">{item.title}</p>
                  {item.lines.map((line, i) => (
                    <p key={i} className="text-slate-400 text-sm">{line}</p>
                  ))}
                  {item.note && <p className="text-amber-400 text-sm mt-1">{item.note}</p>}
                  {item.link && (
                    <a
                      href={item.link.href}
                      target={item.link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-amber-400 hover:text-amber-300 text-sm font-medium mt-2 block transition-colors"
                    >
                      {item.link.label} &rarr;
                    </a>
                  )}
                  {item.link2 && (
                    <a
                      href={item.link2.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-400 hover:text-green-300 text-sm font-medium block transition-colors"
                    >
                      {item.link2.label} &rarr;
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10">
              {success ? (
                <div className="text-center py-16">
                  <CheckCircle size={60} className="text-green-400 mx-auto mb-6" />
                  <h3
                    className="text-3xl font-bold text-white mb-4"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-slate-400 mb-8">Thank you for reaching out. We&apos;ll get back to you shortly!</p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2
                    className="text-2xl font-bold text-white mb-8"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-300 text-sm font-medium mb-2">Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Priya Sharma"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 text-sm font-medium mb-2">Phone Number</label>
                        <input
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-2">Subject</label>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors"
                      >
                        <option value="" className="bg-slate-800">Select a subject</option>
                        <option value="Reservation Enquiry" className="bg-slate-800">Reservation Enquiry</option>
                        <option value="Private Event" className="bg-slate-800">Private Event / Party</option>
                        <option value="Catering" className="bg-slate-800">Catering Services</option>
                        <option value="Feedback" className="bg-slate-800">Feedback</option>
                        <option value="Other" className="bg-slate-800">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-2">Message *</label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell us how we can help you..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                      />
                    </div>
                    {error && (
                      <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">{error}</p>
                    )}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-lg"
                    >
                      {loading ? (
                        <><span className="animate-spin w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full"></span> Sending...</>
                      ) : (
                        <><Send size={18} /> Send Message</>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl overflow-hidden border border-slate-800 h-[400px] shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14646.0!2d85.3!3d23.34!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e14a2ec55a1b%3A0x2e99b9e0d3bc6f19!2sHotel%20Coral%20Grand!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Reef Location"
          />
        </div>
      </section>
    </div>
  );
}
