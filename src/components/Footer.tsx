import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-300 relative">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <h3 className="text-white font-light text-lg md:text-xl mb-4 md:mb-6 pb-2 border-b border-gray-800">{t('contact.title')}</h3>
            <div className="space-y-3">
              <a href={`tel:${t('contact.phone')}`} className="flex items-center space-x-3 group">
                <Phone className="h-4 w-4" />
                <span className="group-hover:text-white transition-colors">{t('contact.phone')}</span>
              </a>
              <a href={`mailto:${t('contact.email')}`} className="flex items-center space-x-3 group">
                <Mail className="h-4 w-4" />
                <span className="group-hover:text-white transition-colors">{t('contact.email')}</span>
              </a>
              <div className="flex items-start space-x-3 pt-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>{t('contact.address')}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-light text-xl mb-6 pb-2 border-b border-gray-800">{t('contact.hours.title')}</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Clock className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="mb-1">{t('contact.hours.weekdays')}</p>
                  <p className="mb-1">{t('contact.hours.saturday')}</p>
                  <p>{t('contact.hours.sunday')}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-light text-xl mb-6 pb-2 border-b border-gray-800">{t('company.title')}</h3>
            <div className="space-y-3">
              <p>{t('company.taxNumber')}</p>
              <p>{t('company.regNumber')}</p>
              <div className="pt-2 space-y-1">
                <p className="text-sm text-gray-400">{t('company.bankAccounts.title')}</p>
                {t('company.bankAccounts.accounts').map((account, index) => (
                  <p key={index}>{account}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800/50 text-center">
          <p className="text-sm text-gray-400">{t('copyright').replace('{year}', new Date().getFullYear().toString())}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;