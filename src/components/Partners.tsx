import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import daikinLogo from '/assets/daikin-logo-removebg-preview.png';
import toshibaLogo from '/assets/Toshiba-Logo.png';
import mitsubishiLogo from '/assets/Mitsubishi-logo-removebg-preview.png';
import logo1 from '/assets/logo1-removebg-preview.png';
import logo2 from '/assets/logo.2-removebg-preview.png';
import logo3 from '/assets/logo3-removebg-preview.png';
import logo4 from '/assets/logo4-removebg-preview.png';
import logo5 from '/assets/logo5-removebg-preview.png';

const partners = [
  { name: 'Daikin', logo: daikinLogo },
  { name: 'Partner 2', logo: logo2 },
  { name: 'Partner 1', logo: logo1 },
  { name: 'Partner 3', logo: logo3 },
  { name: 'Partner 4', logo: logo4 },
  { name: 'Partner 5', logo: logo5 },
  { name: 'Toshiba', logo: toshibaLogo },
  { name: 'Mitsubishi', logo: mitsubishiLogo },
  { name: 'Sponsor', logo: 'https://raw.githubusercontent.com/stubi7/hidramont/main/Screenshot%202025-09-10%20122320.png' },
  { name: 'Sponsor 2', logo: 'https://via.placeholder.com/160x80/f97316/ffffff?text=PARTNER' },
];

const Partners = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-light text-center text-gray-900 mb-8 md:mb-12">
          <span className="relative">
            {t('partners.title')}
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
          </span>
        </h2>
        
        <div className="flex overflow-hidden py-4">
          <div className="flex animate-scroll space-x-12">
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 w-32 md:w-40 h-16 md:h-20 flex items-center justify-center"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;