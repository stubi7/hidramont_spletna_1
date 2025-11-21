import React, { useEffect, useContext, useState, useCallback } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { LanguageContext } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import logo from '/assets/hidramont-logo.png';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('domov');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage } = useContext(LanguageContext);
  const { t } = useTranslation();
  const location = useLocation();

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    const path = location.pathname.slice(1) || 'domov';
    setActiveSection(path);
    closeMenu();
  }, [location]);

  const navItems = [
    { id: 'domov', label: t('nav.home'), path: '/' },
    { id: 'o-nas', label: t('nav.about'), path: '/o-nas' },
    { id: 'storitve', label: t('nav.services'), path: '/storitve' },
  ];

  return (
    <>
      {/* Mobile menu overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMenu}
        />
      )}
    <nav className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end h-16">
          <div className="flex-shrink-0">
            <img
              src={logo}
              alt="Hidramont"
              className="h-14"
            />
          </div>
          
          <button
            className="md:hidden ml-auto p-2 text-gray-700 hover:text-gray-900"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          <div className="hidden md:flex items-center space-x-8 ml-auto mr-8">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={`text-gray-700 hover:text-gray-900 px-3 py-2 text-base font-light relative whitespace-nowrap
                ${activeSection === item.id ? 'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent-500' : ''}`}
                onClick={() => setActiveSection(item.id)}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => setLanguage(language === 'si' ? 'de' : 'si')}
              className="text-base font-light text-gray-700 hover:text-gray-900 whitespace-nowrap"
            >
              {language === 'si' ? 'DE' : 'SI'}
            </button>
            
            <a
              href="tel:+38640955334"
              className="flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 hover:bg-primary-500 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="h-4 w-4" />
              <span className="text-base font-light">+386 40 955 334</span>
            </a>
          </div>
        </div>
        
        {/* Mobile menu */}
        <div
          className={`
            fixed top-16 right-0 bottom-0 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50
            ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}
            md:hidden
          `}
        >
          <div className="flex flex-col p-6 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={`text-gray-700 hover:text-gray-900 py-2 text-lg font-light relative
                  ${activeSection === item.id ? 'text-accent-500' : ''}`}
                onClick={() => {
                  setActiveSection(item.id);
                  closeMenu();
                }}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setLanguage(language === 'si' ? 'de' : 'si');
                closeMenu();
              }}
              className="text-lg font-light text-gray-700 hover:text-gray-900 py-2 text-left"
            >
              {language === 'si' ? 'DE' : 'SI'}
            </button>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
};

export default Navbar;