import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import teamImage from '/assets/shutterstock_500711254-1200x650.jpg';

const About = () => {
  const { t } = useTranslation();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-light text-gray-900 mb-6">{t('about.title')}</h2>
            <div className="w-20 h-1 mb-8 bg-gradient-to-r from-primary-500 to-accent-500" />
            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed">{t('about.intro')}</p>
              <p className="text-gray-600 leading-relaxed">{t('about.description.quality')}</p>
              <p className="text-gray-600 leading-relaxed">{t('about.description.leadership')}</p>
              <p className="text-gray-600 leading-relaxed">{t('about.description.experience')}</p>
              <p className="text-gray-600 leading-relaxed">{t('about.description.sustainability')}</p>
            </div>
          </div>
          
          <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-lg ring-1 ring-primary-500/10">
            <img
              src={teamImage}
              alt="Hidramont team at work"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;