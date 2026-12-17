import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/contexts/CartContext';
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Treasureshirt — Handgeperst in Landen',
  description: 'T-shirts en hoodies met eigen prints, met de hand geperst in Landen, België. Maandelijkse drops en The Original — altijd beschikbaar.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <div className="announce-bar">
              Drop 01 — 2026&nbsp;&nbsp;·&nbsp;&nbsp;Handgeperst in Landen&nbsp;&nbsp;·&nbsp;&nbsp;Levering BE &amp; NL&nbsp;&nbsp;·&nbsp;&nbsp;14 dagen retour
            </div>
            <Navbar />
            <CartDrawer />
            {children}
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
