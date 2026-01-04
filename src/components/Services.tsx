import { services } from '@/lib/data';
import { FontAwesomeIcon, Icons, ServiceIcons } from '@/lib/fontawesome-icons';

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">My <span className="text-gradient">Services</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive digital solutions tailored to your brand&apos;s needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-animation">
          {services.map((service, index) => (
            <div key={index} className="glass-effect rounded-2xl p-8 floating-card group">
              <div className="w-16 h-16 rounded-2xl bg-primary-500/20 flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                <FontAwesomeIcon className="text-primary-400 text-2xl" icon={ServiceIcons[service.icon as keyof typeof ServiceIcons]} />
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              <ul className="text-gray-400 space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <FontAwesomeIcon icon={Icons.faCheck} className="text-primary-500 mr-2 text-sm" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="text-primary-400 font-medium flex items-center group-hover:text-primary-300 transition-colors">
                Learn more <FontAwesomeIcon icon={Icons.faArrowRight} className="ml-2 text-sm" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}