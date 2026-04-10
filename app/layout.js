import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'The Reef Rooftop Restaurant Ranchi | Best Rooftop Dining in Jharkhand',
  description:
    "Experience Ranchi's finest rooftop dining at The Reef. Stunning views, live music, cocktails & exquisite North Indian and international cuisine. Located at Hotel Coral Grand, Purulia Road, Kantatoli. Reserve your table now! +91 62993 94359",
  keywords:
    'rooftop restaurant Ranchi, best restaurant Ranchi, fine dining Ranchi, rooftop dining Ranchi, Hotel Coral Grand restaurant, North Indian restaurant Ranchi, cocktails Ranchi, live music restaurant Ranchi, restaurant near me Ranchi, The Reef Ranchi',
  openGraph: {
    title: 'The Reef Rooftop Restaurant Ranchi',
    description:
      "Ranchi's most breathtaking rooftop dining experience. Live music, cocktails, and exquisite cuisine at Hotel Coral Grand.",
    url: 'https://thereefranchi.com',
    siteName: 'The Reef Rooftop Restaurant',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?w=1200',
        width: 1200,
        height: 630,
        alt: 'The Reef Rooftop Restaurant Ranchi',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Reef Rooftop Restaurant Ranchi',
    description: "Ranchi's finest rooftop dining experience",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'The Reef Rooftop Restaurant',
  image: 'https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?w=800',
  '@id': 'https://thereefranchi.com',
  url: 'https://thereefranchi.com',
  telephone: '+91-62993-94359',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Hotel Coral Grand, Purulia Rd, opposite Audi showroom, Kantatoli',
    addressLocality: 'Ranchi',
    addressRegion: 'Jharkhand',
    postalCode: '834001',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 23.3441,
    longitude: 85.3096,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '12:00',
      closes: '22:00',
    },
  ],
  servesCuisine: ['North Indian', 'International', 'Continental'],
  priceRange: 'Rs Rs Rs',
  acceptsReservations: true,
  hasMap: 'https://maps.app.goo.gl/JAJ4Mq3gQbEePvLUA',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.6',
    reviewCount: '500',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={inter.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
