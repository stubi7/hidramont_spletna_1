import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import teamImage from '/assets/shutterstock_500711254-1200x650.jpg';

function AboutPage() {
  const { t } = useTranslation();

  return (
    <main className="pt-16">
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-lg ring-1 ring-primary-500/10">
              <img
                src={teamImage}
                alt="Hidramont team at work"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
            </div>
            
            <div>
              <h1 className="text-4xl font-light text-center text-gray-900 mb-6">
                {t('about.title')}
                <div className="w-20 h-1 mx-auto mt-6 bg-gradient-to-r from-primary-500 to-accent-500" />
              </h1>
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed mb-6">{t('about.intro')}</p>
                <p className="text-gray-600 leading-relaxed mb-6">{t('about.description.quality')}</p>
                <p className="text-gray-600 leading-relaxed mb-6">{t('about.description.leadership')}</p>
                <p className="text-gray-600 leading-relaxed mb-6">{t('about.description.experience')}</p>
                <p className="text-gray-600 leading-relaxed">{t('about.description.sustainability')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-medium mb-4">{t('about.values.title')}</h3>
              <ul className="space-y-3">
                {t('about.values.items').map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-medium mb-4">{t('about.advantages.title')}</h3>
              <ul className="space-y-3">
                {t('about.advantages.items').map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <span className="w-1.5 h-1.5 bg-accent-500 rounded-full mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-medium mb-4">{t('about.commitment.title')}</h3>
              <ul className="space-y-3">
                {t('about.commitment.items').map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;