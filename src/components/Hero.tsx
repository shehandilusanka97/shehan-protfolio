import { FontAwesomeIcon, Icons } from '@/lib/fontawesome-icons';
import {portfolioData} from '@/lib/data';
import avatar from '../../public/sk_avatar.png';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-16 md:mb-0 animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              {portfolioData.name}
            </h1>
            <h2 className="text-2xl md:text-3xl text-primary-300 mb-8">
              Luxury Web Experiences & Digital Innovation
            </h2>
            <p className="text-lg text-gray-300 mb-10 max-w-lg">
              {portfolioData.description}
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => scrollToSection('portfolio')}
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 border-glow flex items-center"
              >
                View My Work&nbsp;<FontAwesomeIcon icon={Icons.faArrowRight} />
              </button>
            </div>
          </div>

          <div className="md:w-2/5 relative">
            <div className="relative z-10 animate-float">
              <div
                className="hero-image-container mx-auto rounded-full bg-linear-to-br from-primary-500 to-primary-800 flex items-center justify-center overflow-hidden border-4 border-white/10"
              >
                <img 
                  src={avatar.src}
                  alt="Alexander Sterling" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-10 -left-10 w-20 h-20 rounded-full bg-primary-500/20 animate-float"
              style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute -bottom-5 -right-5 w-16 h-16 rounded-full bg-primary-400/30 animate-float"
              style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 -right-10 w-12 h-12 rounded-full bg-primary-300/40 animate-float"
              style={{ animationDelay: '1.5s' }}></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-slow-bounce">
        <button 
          onClick={() => scrollToSection('about')}
          className="text-primary-400 flex flex-col items-center focus:outline-none hover:text-primary-300 transition-colors duration-200"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <FontAwesomeIcon icon={Icons.faChevronDown} />
        </button>
      </div>
    </section>
  );
}