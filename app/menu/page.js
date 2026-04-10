'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const menuCategories = [
  {
    id: 'starters',
    label: 'Starters',
    emoji: '🥗',
    items: [
      { name: 'Reef Special Tikka Platter', desc: 'Assorted tandoor-grilled meats & paneer with mint chutney', price: 'Rs 449', tag: 'Best Seller', veg: false },
      { name: 'Crispy Calamari', desc: 'Golden-fried squid rings with garlic aioli & lemon', price: 'Rs 399', tag: "Chef's Pick", veg: false },
      { name: 'Paneer Hariyali Tikka', desc: 'Cottage cheese marinated in green herbs, chargrilled to perfection', price: 'Rs 329', veg: true },
      { name: 'Veg Mezze Platter', desc: 'Hummus, pita, olives, tabbouleh & roasted veggies', price: 'Rs 349', tag: 'Vegan', veg: true },
      { name: 'Loaded Nachos', desc: 'Crispy tortillas with salsa, guacamole & cheese dip', price: 'Rs 299', veg: true },
      { name: 'Chicken Lollipop (6 pcs)', desc: 'Spicy marinated chicken winglets with sweet chilli sauce', price: 'Rs 369', tag: 'Spicy', veg: false },
    ],
  },
  {
    id: 'mains',
    label: 'Main Course',
    emoji: '🍲',
    items: [
      { name: 'Butter Chicken', desc: 'Classic Punjabi butter chicken in rich tomato-cream gravy', price: 'Rs 449', tag: 'Most Loved', veg: false },
      { name: 'Dal Makhani', desc: 'Slow-cooked black lentils, butter & cream - a North Indian staple', price: 'Rs 329', tag: 'Veg', veg: true },
      { name: 'Lamb Rogan Josh', desc: 'Kashmiri-style slow-braised lamb with aromatic whole spices', price: 'Rs 549', tag: 'Chef Special', veg: false },
      { name: 'Reef Mushroom Risotto', desc: 'Creamy Arborio rice with wild mushrooms, truffle oil & parmesan', price: 'Rs 449', veg: true },
      { name: 'Grilled Basa with Herb Butter', desc: 'Pan-seared river fish with garden herb butter & seasonal veggies', price: 'Rs 529', veg: false },
      { name: 'Paneer Shahi Kofta', desc: 'Stuffed cottage cheese dumplings in a fragrant royal gravy', price: 'Rs 379', veg: true },
    ],
  },
  {
    id: 'breads',
    label: 'Breads & Rice',
    emoji: '🍞',
    items: [
      { name: 'Garlic Naan (2 pcs)', desc: 'Soft leavened bread with garlic & butter from tandoor', price: 'Rs 99', veg: true },
      { name: 'Peshwari Naan', desc: 'Sweet naan stuffed with coconut, almonds & sultanas', price: 'Rs 129', veg: true },
      { name: 'Reef Special Biryani', desc: 'Aromatic long-grain basmati with saffron, fried onions & raita', price: 'Rs 499', tag: 'Must Try', veg: false },
      { name: 'Veg Dum Biryani', desc: 'Fragrant basmati with seasonal vegetables & saffron', price: 'Rs 379', veg: true },
      { name: 'Laccha Paratha', desc: 'Flaky layered whole-wheat flatbread', price: 'Rs 89', veg: true },
    ],
  },
  {
    id: 'cocktails',
    label: 'Cocktails & Bar',
    emoji: '🍸',
    items: [
      { name: 'The Reef Signature', desc: 'House cocktail with blue curacao, vodka, lime & ginger beer', price: 'Rs 399', tag: 'Our Signature', veg: true },
      { name: 'Rooftop Sunset', desc: 'Dark rum, passion fruit, mango & a float of prosecco', price: 'Rs 449', tag: 'Popular', veg: true },
      { name: 'Classic Mojito', desc: 'White rum, fresh mint, lime & soda water on crushed ice', price: 'Rs 349', veg: true },
      { name: 'Reef Sangria (Pitcher)', desc: 'Red wine sangria with seasonal fruits & cinnamon', price: 'Rs 899', tag: 'Pitcher', veg: true },
      { name: 'Craft Beer Selection', desc: "Ask your server for today's craft beer menu", price: 'Rs 299+', veg: true },
      { name: 'Wine by the Glass', desc: 'Curated selection of Old & New World wines', price: 'Rs 399+', veg: true },
    ],
  },
  {
    id: 'mocktails',
    label: 'Mocktails & Beverages',
    emoji: '🥤',
    items: [
      { name: 'Virgin Reef Special', desc: 'Blue lemon soda with mint, ginger & tropical fruit', price: 'Rs 199', tag: 'N/A', veg: true },
      { name: 'Mango Lassi', desc: 'Chilled thick mango yoghurt drink with cardamom', price: 'Rs 179', veg: true },
      { name: 'Cold Brew Coffee', desc: '12-hour cold brewed single-origin coffee over ice', price: 'Rs 229', tag: 'Popular', veg: true },
      { name: 'Masala Chai', desc: 'Traditional Indian spiced tea brewed fresh', price: 'Rs 99', veg: true },
      { name: 'Fresh Fruit Juice', desc: "Seasonal freshly pressed juices - ask server for today's selection", price: 'Rs 149', veg: true },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    emoji: '🍰',
    items: [
      { name: 'Gulab Jamun with Vanilla Ice Cream', desc: 'Warm rose-flavoured dumplings with cold vanilla gelato', price: 'Rs 249', tag: 'Best Seller', veg: true },
      { name: 'Reef Chocolate Lava Cake', desc: 'Warm dark chocolate fondant with vanilla cream & berries', price: 'Rs 329', tag: 'Must Try', veg: true },
      { name: 'Mango Panna Cotta', desc: 'Silky Italian cream pudding with fresh alphonso mango', price: 'Rs 279', veg: true },
      { name: 'Kulfi on Stick', desc: 'Traditional Indian ice cream in pistachio, rose & mango', price: 'Rs 199', veg: true },
      { name: 'Tiramisu', desc: 'Classic Italian espresso-soaked ladyfingers with mascarpone', price: 'Rs 349', tag: "Chef's Pick", veg: true },
    ],
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('starters');

  const activeMenu = menuCategories.find((c) => c.id === activeCategory);

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Hero */}
      <section className="relative py-36 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/35420084/pexels-photo-35420084.jpeg?w=1920)' }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <p className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Our Menu</p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            A Culinary Journey
          </h1>
          <p className="text-slate-300 text-xl">Explore our carefully curated menu featuring the finest North Indian & international cuisine</p>
        </div>
      </section>

      {/* Happy Hour Note */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-4">
        <p className="text-center text-amber-400 text-sm font-medium">
          Happy Hours: 3:00 PM - 6:00 PM Daily | Ask about our All-You-Can-Eat special!
        </p>
      </div>

      {/* Category Tabs */}
      <section className="sticky top-20 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-amber-500/30 hover:text-amber-400'
                }`}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h2
            className="text-3xl font-bold text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            {activeMenu?.emoji} {activeMenu?.label}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeMenu?.items.map((item) => (
            <div
              key={item.name}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/30 transition-all duration-300 group relative overflow-hidden"
            >
              {item.tag && (
                <span
                  className={`absolute top-4 right-4 px-3 py-1 text-xs font-bold rounded-full ${
                    item.tag === 'Best Seller' || item.tag === 'Most Loved'
                      ? 'bg-amber-500 text-slate-950'
                      : item.tag === 'Vegan' || item.tag === 'Veg'
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : item.tag === 'Spicy'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}
                >
                  {item.tag}
                </span>
              )}
              <div className="flex items-start gap-2 mb-3">
                {item.veg ? (
                  <div className="w-5 h-5 border-2 border-green-500 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                ) : (
                  <div className="w-5 h-5 border-2 border-red-500 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                )}
                <h3
                  className="text-white font-semibold text-lg leading-tight pr-16"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {item.name}
                </h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-amber-400 font-bold text-xl">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Veg/Non-Veg Legend */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="flex items-center gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-green-500 rounded flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
            </div>
            <span>Vegetarian</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-red-500 rounded flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
            </div>
            <span>Non-Vegetarian</span>
          </div>
          <span className="text-slate-600">All prices in INR. Taxes applicable.</span>
        </div>
      </div>

      {/* CTA */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Ready to Dine?
          </h2>
          <p className="text-slate-400 mb-8">Book your table now and experience the finest rooftop dining in Ranchi</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/reservations"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2 group"
            >
              Reserve a Table
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/916299394359"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
