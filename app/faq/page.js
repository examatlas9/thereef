'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Phone, ArrowRight } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: 'Where is The Reef Rooftop Restaurant located?',
      a: 'The Reef is located on the rooftop of Hotel Coral Grand, Purulia Road, opposite the Audi showroom, Kantatoli, Ranchi, Jharkhand - 834001. We are easily accessible from all parts of Ranchi.',
    },
    {
      q: 'What are your opening hours?',
      a: 'We are open daily from 12:00 PM to 10:00 PM. On Fridays and Saturdays, we stay open until 11:00 PM. Our Happy Hours are from 3:00 PM to 6:00 PM daily.',
    },
    {
      q: 'Do I need to make a reservation?',
      a: 'Walk-ins are always welcome! However, we strongly recommend making a reservation for weekends, public holidays, and special occasions. You can book online, call us at +91 62993 94359, or message us on WhatsApp.',
    },
    {
      q: 'What type of cuisine do you serve?',
      a: 'The Reef specialises in North Indian cuisine and international dishes. Our menu includes a wide range of starters, main courses, breads, rice dishes, desserts, and an extensive bar menu featuring cocktails, mocktails, wines, spirits, and craft beers.',
    },
    {
      q: 'Do you have options for vegetarians and vegans?',
      a: 'Absolutely! We have an extensive vegetarian menu with many vegan-friendly options too. Look for the green dot indicator on our menu. We also offer organic dishes and healthy options for health-conscious diners.',
    },
    {
      q: 'Do you host private events and parties?',
      a: 'Yes! We have a dedicated private dining room perfect for birthdays, anniversaries, corporate dinners, kitty parties, and other special occasions. Please contact us in advance to discuss your requirements and customise the experience.',
    },
    {
      q: 'Do you offer catering services in Ranchi?',
      a: 'Yes, we offer professional catering services for events in Ranchi and nearby areas. This includes corporate events, weddings, and large gatherings. Please contact us to discuss your requirements.',
    },
    {
      q: 'Is The Reef accessible for people with disabilities?',
      a: 'Absolutely. We are committed to being inclusive. The Reef has wheelchair-accessible car parking, wheelchair-accessible seating, and fully equipped wheelchair-accessible toilet facilities.',
    },
    {
      q: 'Do you have live music?',
      a: 'Yes! We feature live music on weekends and special occasions. The ambiance is elevated with live performances that perfectly complement your dining experience. Follow us on social media for upcoming events.',
    },
    {
      q: 'What is Happy Hour at The Reef?',
      a: 'Our Happy Hour runs every day from 3:00 PM to 6:00 PM and features special discounts on cocktails, beers, wines and select food items. It is the perfect time to unwind after work with friends!',
    },
    {
      q: 'Do you offer takeaway and delivery?',
      a: 'Yes, we offer both takeaway and delivery options. You can order via phone or WhatsApp. We also have a drive-through option for quick contactless pickups. Delivery is available within select areas of Ranchi.',
    },
    {
      q: 'Is there parking available?',
      a: 'Yes, parking is available at Hotel Coral Grand. We also have dedicated wheelchair-accessible parking spaces.',
    },
    {
      q: 'Do you have a fireplace?',
      a: 'Yes! Our stunning fireplace makes The Reef the perfect winter dining destination in Ranchi. It creates a cosy, romantic ambiance that our guests absolutely love during the cooler months.',
    },
    {
      q: 'Can I host a corporate lunch or dinner at The Reef?',
      a: 'Certainly. The Reef is a popular choice for business lunches and corporate dinners in Ranchi. Our private dining room offers a professional yet elegant setting. Please contact us to discuss your requirements.',
    },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Hero */}
      <section className="py-36 px-4 text-center bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="pt-4 max-w-3xl mx-auto">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">FAQs</p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Frequently Asked Questions
          </h1>
          <p className="text-slate-400 text-xl">
            Everything you need to know about The Reef Rooftop Restaurant in Ranchi.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`bg-slate-900 border rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === idx ? 'border-amber-500/40' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span
                  className={`font-semibold text-lg pr-4 ${
                    openIndex === idx ? 'text-amber-400' : 'text-white'
                  }`}
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-amber-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === idx ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="h-px bg-slate-800 mb-4"></div>
                  <p className="text-slate-300 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-16 bg-slate-900 border border-amber-500/20 rounded-3xl p-10 text-center">
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Still Have Questions?
          </h2>
          <p className="text-slate-400 mb-8">Our friendly team is always happy to help. Reach out to us anytime.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+916299394359"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Phone size={18} /> Call Us
            </a>
            <a
              href="https://wa.me/916299394359"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              WhatsApp Us
            </a>
            <Link
              href="/contact"
              className="px-8 py-4 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 group"
            >
              Contact Form <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
