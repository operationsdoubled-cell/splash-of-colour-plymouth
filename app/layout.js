import './globals.css';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Effects from '@/components/Effects';

export const metadata = {
  title: "Splash of Colour | Plymouth Painting & Decorating",
  description:
    "Splash of Colour. Fully qualified, fully insured painting and decorating across Plymouth and the South West. Interior, exterior, wallpapering and more. Call 07950 582891.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <div className="nav-backdrop"></div>
        <main>{children}</main>
        <Footer />
        <Script src="https://unpkg.com/lucide@latest" strategy="afterInteractive" />
        <Effects />
      </body>
    </html>
  );
}
