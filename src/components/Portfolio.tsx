'use client';

import { portfolioData } from '@/lib/data';
import { useState } from 'react';

export default function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);


  return (
    <section id="portfolio" className="py-20 bg-dark-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Work</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">A selection of premium projects that showcase my expertise</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.projects.map((project, index) => (
            <div 
              key={index}
              className="rounded-2xl overflow-hidden group floating-card relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={project.image || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className={`absolute inset-0 bg-linear-to-t from-dark-900 to-transparent transition-opacity duration-300 flex items-end p-6 ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
              }`}>
                <div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="bg-primary-500/20 text-primary-300 text-xs px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project?.link && (
                    <a 
                      href={project?.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-primary-400 hover:text-primary-300 transition-colors"
                    >
                      View Project →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="text-center mt-12">
          <button
            className="border border-primary-500 text-primary-400 hover:bg-primary-900/20 px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center mx-auto"
          >
            View All Projects <FontAwesomeIcon icon={Icons.faArrowRight} className="ml-2" />
          </button>
        </div> */}
      </div>
    </section>
  );
}