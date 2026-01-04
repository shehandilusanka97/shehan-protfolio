'use client';
import { portfolioData } from "@/lib/data";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="py-10 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-2xl font-bold text-gradient"
            >
              {portfolioData.logoText}<span className="text-white">.</span>
            </button>
          </div>

          <div className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}