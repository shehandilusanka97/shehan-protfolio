'use client';

import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PageLoader from '@/components/PageLoader';
import CustomCursor from '@/components/CustomCursor';
import { useEffect, useState } from 'react';
import { portfolioData } from '@/lib/data';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState<boolean>(true);
  const [navScrolled, setNavScrolled] = useState<boolean>(false);

  useEffect(() => {
    // Page loader
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    // Navigation scroll effect with glass background
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const isScrolled = scrollY > 50;
      setNavScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initialize first section as visible
    const firstSection = document.querySelector('section');
    if (firstSection) {
      firstSection.classList.add('visible');
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <title>{portfolioData.pageTitle}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content={portfolioData.description} />
      </head>
      <body className={`${inter.className} bg-gradient-luxury text-white font-sans overflow-x-hidden`}>
        <CustomCursor />
        <PageLoader loading={loading} />
        <Navigation scrolled={navScrolled} />
        {children}
        <Footer />
      </body>
    </html>
  );
}