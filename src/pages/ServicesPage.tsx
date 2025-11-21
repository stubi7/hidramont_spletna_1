import React from 'react';
import { Droplet, Flame, Wind } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import plumber0Image from '/assets/plumber0.jpg';
import heating0Image from '/assets/heating0 copy.jpg';
import ventilation0Image from '/assets/ventilation0.jpeg';
import plumber1Image from '/assets/plumber1.jpg';
import plumber2Image from '/assets/plumber2.jpg';
import heating1Image from '/assets/heating1.jpg';
import heating2Image from '/assets/e84d53bc8983dc2f7d13.jpeg';
import heating3Image from '/assets/heating3.jpg';
import ventilation1Image from '/assets/ventilation0.jpeg';

function ServicesPage() {
  const { t } = useTranslation();

  const detailedServices = [
    {
      icon: Droplet,
      title: t('services.plumbing.title'),
      description: t('services.plumbing.description'),
      image: plumber0Image,
      details: t('services.plumbing.details')
    },
    {
      icon: Flame,
      title: t('services.heating.title'),
      description: t('services.heating.description'),
      image: heating0Image,
      details: t('services.heating.details')
    },
    {
      icon: Wind,
      title: t('services.ventilation.title'),
      description: t('services.ventilation.description'),
      image: ventilation0Image,
      details: t('services.ventilation.details')
    },
  ];

  return (
    <main className="pt-16">
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
          <h1 className="text-3xl md:text-4xl font-light text-center text-gray-900 mb-4 md:mb-6">
            {t('services.title')}
            <div className="w-20 h-1 mx-auto mt-6 bg-gradient-to-r from-primary-500 to-accent-500" />
          </h1>
          
          <p className="text-gray-600 text-center max-w-4xl mx-auto leading-relaxed text-base md:text-lg">
            {t('services.intro')}
          </p>
          
          <div className="space-y-16 md:space-y-24">
            {detailedServices.map((service) => (
              <div key={service.title} className="space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <service.icon className="w-10 h-10 md:w-12 md:h-12 text-primary-500 mb-4 md:mb-6" />
                    <h2 className="text-2xl md:text-3xl font-light mb-4 md:mb-6">{service.title}</h2>
                    <p className="text-gray-600 leading-relaxed mb-8">
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {Array.isArray(service.details) && service.details.map((serviceGroup, index) => {
                    let serviceImage = service.image;
                    if (service.title === t('services.plumbing.title')) {
                      serviceImage = index === 0 ? plumber1Image : plumber2Image;
                    } else if (service.title === t('services.heating.title')) {
                      serviceImage = index === 0 ? heating1Image : index === 1 ? heating2Image : heating3Image;
                    } else if (service.title === t('services.ventilation.title')) {
                      serviceImage = ventilation1Image;
                    }
                    
                    return (
                      <div key={serviceGroup.title} className="bg-gray-50 rounded-lg overflow-hidden">
                        <div className="relative h-48">
                          <img
                            src={serviceImage}
                            alt={serviceGroup.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <h3 className="absolute bottom-4 left-6 text-xl font-medium text-white">
                            {serviceGroup.title}
                          </h3>
                        </div>
                        <div className="p-6">
                          <p className="text-gray-600 leading-relaxed">
                            {serviceGroup.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ServicesPage;