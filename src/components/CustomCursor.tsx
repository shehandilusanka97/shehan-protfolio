'use client';

import { useEffect, useState } from 'react';
import { Position } from '@/lib/types';

export default function CustomCursor() {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [hovering, setHovering] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || typeof window === 'undefined') return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setHovering(true);
    const handleMouseLeave = () => setHovering(false);

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .floating-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div 
      className="cursor-follower fixed w-10 h-10 border-2 border-primary-500 rounded-full pointer-events-none z-9999 mix-blend-difference transition-transform duration-150"
      style={{
        left: `${position.x - 20}px`,
        top: `${position.y - 20}px`,
        transform: hovering ? 'scale(1.5)' : 'scale(1)',
        backgroundColor: hovering ? 'rgba(34, 197, 94, 0.1)' : 'transparent'
      }}
    />
  );
}