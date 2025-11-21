import React from 'react';
import { Droplet, Flame, Wind } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import vodovodImage from '/assets/vodovod.jpg';
import toplotnaImage from '/assets/toplotna.jpg';
import rekuperacijaImage from '/assets/rekuperacija-1.jpg';

const Services = () => {
  const { t } = useTranslation();

  const servicesData = [
    {
      icon: Droplet,
      title: t('services.plumbing.title'),
      description: t('services.plumbing.description'),
      image: vodovodImage,
      imagePosition: 'left'
    },
    {
      icon: Flame,
      title: t('services.heating.title'),
      description: t('services.heating.description'),
      image: toplotnaImage,
      imagePosition: 'right'
    },
    {
      icon: Wind,
      title: t('services.ventilation.title'),
      description: t('services.ventilation.description'),
      image: rekuperacijaImage,
      imagePosition: 'left'
    },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16 md:space-y-24">
          {servicesData.map((service) => (
            <div key={service.title} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {service.imagePosition === 'left' ? (
                <>
                  <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg ring-1 ring-primary-500/10">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <service.icon className="w-10 h-10 md:w-12 md:h-12 text-primary-500 mb-4 md:mb-6" />
                    <h3 className="text-xl md:text-2xl font-medium mb-3 md:mb-4">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                      {service.description}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <service.icon className="w-12 h-12 text-primary-500 mb-6" />
                    <h3 className="text-2xl font-medium mb-4">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                      {service.description}
                    </p>
                  </div>
                  <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg ring-1 ring-primary-500/10">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;