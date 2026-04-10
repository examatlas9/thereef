import Link from 'next/link';
import { ArrowRight, Award, Heart, Users, Leaf, MapPin } from 'lucide-react';

export const metadata = {
  title: 'About Us | The Reef Rooftop Restaurant Ranchi',
  description:
    'Learn about The Reef Rooftop Restaurant in Ranchi. Our story, our passion for great food, and commitment to creating extraordinary dining experiences at Hotel Coral Grand.',
};

const values = [
  {
    icon: Heart,
    title: 'Passion for Food',
    desc: 'Every dish is crafted with love using the freshest, locally sourced and organic ingredients.',
  },
  {
    icon: Users,
    title: 'Exceptional Hospitality',
    desc: 'Our team is dedicated to ensuring every guest leaves with a smile and unforgettable memories.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Practices',
    desc: 'We prioritise organic ingredients, vegan options, and eco-conscious dining practices.',
  },
  {
    icon: Award,
    title: 'Excellence First',
    desc: 'Recognised as the best rooftop dining experience in Ranchi with a 4.6 Google rating.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Hero */}
      <section className="relative py-40 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1756397391675-dce7c5faf9cc?w=1920)' }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">About Us</p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Story
          </h1>
          <p className="text-slate-300 text-xl leading-relaxed">
            A polished open-air destination born from a love of great food, warm hospitality, and the magic of Ranchi&apos;s sky.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Our Story</p>
            <h2
              className="text-4xl font-bold text-white mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              From a Vision to Ranchi&apos;s{' '}
              <span className="text-amber-400 italic">Favourite Rooftop</span>
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                The Reef Rooftop Restaurant was born from a simple yet powerful vision: to create a dining space in Ranchi that transcends the ordinary. Perched atop the iconic Hotel Coral Grand on Purulia Road, we set out to transform the rooftop into a destination where food, ambiance, and community come together beautifully.
              </p>
              <p>
                Today, The Reef stands as a testament to that vision - a polished open-air lounge offering the finest North Indian and international cuisine, complemented by an exceptional bar program, live music, and breathtaking views of Ranchi&apos;s skyline.
              </p>
              <p>
                We&apos;re proud to serve Ranchi&apos;s discerning diners - from intimate anniversary dinners and birthday celebrations to corporate luncheons and lively weekend brunches. Our 4.6 Google rating reflects not just our food, but our commitment to creating memories.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?w=800"
              alt="The Reef Rooftop Restaurant Story"
              className="rounded-2xl w-full h-[480px] object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-2xl">
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="text-amber-400 text-xl">&#9733;</span>
                ))}
              </div>
              <p className="text-white font-bold text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>4.6/5</p>
              <p className="text-slate-400 text-sm">Google Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">Our Values</p>
            <h2
              className="text-4xl font-bold text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              What Drives Us
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="text-center p-8 bg-slate-900 border border-slate-800 rounded-2xl hover:border-amber-500/30 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <v.icon size={28} className="text-amber-400" />
                </div>
                <h3
                  className="text-white font-bold text-lg mb-3"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {v.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cuisine Overview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1611520175743-30ff00129621?w=800"
              alt="Fine Dining at The Reef"
              className="rounded-2xl w-full h-[400px] object-cover shadow-2xl"
            />
          </div>
          <div>
            <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Our Cuisine</p>
            <h2
              className="text-4xl font-bold text-white mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              A World of Flavours on Your Plate
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              Our kitchen is a celebration of diversity. From the rich, aromatic gravies of North India to delicate international preparations - our chefs bring decades of experience to every plate.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                'North Indian Cuisine',
                'Continental Dishes',
                'Vegetarian & Vegan',
                'Organic Ingredients',
                'Healthy Options',
                'Gluten-Free Available',
                'All-You-Can-Eat Specials',
                'Private Dining Menu',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center">
          <MapPin size={40} className="text-amber-400 mx-auto mb-4" />
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Visit Us in Ranchi
          </h2>
          <p className="text-slate-300 text-lg mb-2">Hotel Coral Grand, Purulia Road</p>
          <p className="text-slate-400 mb-6">Opposite Audi Showroom, Kantatoli, Ranchi, Jharkhand - 834001</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reservations"
              className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-all flex items-center gap-2 group"
            >
              Reserve a Table <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://maps.app.goo.gl/JAJ4Mq3gQbEePvLUA"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl transition-all flex items-center gap-2"
            >
              <MapPin size={16} /> Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
