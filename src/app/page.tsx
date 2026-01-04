'use client';

import { useEffect } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';

export default function Home() {
  useEffect(() => {
    initializeAnimations();
  }, []);

  const initializeAnimations = () => {
    const staggerElements = document.querySelectorAll('.stagger-animation');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.3 });

    staggerElements.forEach(element => observer.observe(element));

    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        
          const sectionId = entry.target.getAttribute('id');
          if (sectionId === 'about') {
            animateSkillBars(entry.target);
          }
        }
      });
    }, { 
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => sectionObserver.observe(section));
  };

  const animateSkillBars = (section: Element) => {
    const skillBars = section.querySelectorAll('.skill-progress');
    skillBars.forEach((bar, index) => {
      setTimeout(() => {
        const width = (bar as HTMLElement).style.width;
        (bar as HTMLElement).style.width = '0';
        setTimeout(() => {
          (bar as HTMLElement).style.width = width;
        }, 100);
      }, index * 200);
    });
  };

  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
    </main>
  );
}