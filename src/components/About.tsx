import { FontAwesomeIcon, Icons } from '@/lib/fontawesome-icons';
import { portfolioData } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="py-20 bg-dark-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{portfolioData.about.subtitle}</p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-2/5 mb-10 md:mb-0">
            <div className="relative">
              <div className="w-full h-96 rounded-2xl overflow-hidden border-2 border-primary-500/30">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1171&q=80"
                  alt="Working environment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-600 rounded-2xl -z-10"></div>
            </div>
          </div>

          <div className="md:w-1/2 md:pl-12">
            <h3 className="text-2xl font-bold mb-6">{portfolioData.about.bioTitle}</h3>
            <p className="text-gray-300 mb-6">
              {portfolioData.about.bio}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {portfolioData.about.skills.map((skill, index) => (
                <div key={index}>
                  <h4 className="text-primary-400 font-semibold mb-2">{skill.name}</h4>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: skill.level + '%' }}></div>
                  </div>
                </div>
              ))}
            </div>

            <a href={portfolioData.about.cvSrc || '#'} download
              className="border border-primary-500 text-primary-400 hover:bg-primary-900/20 px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center"
            >
              Download CV&nbsp;<FontAwesomeIcon icon={Icons.faDownload} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}