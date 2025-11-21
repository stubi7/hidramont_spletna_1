import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import plumberImage from '/assets/plumber0.jpg';
import heatingImage from '/assets/toplotna1.jpeg';
import ventilationImage from '/assets/ventilation0.jpeg';

const images = [
  plumberImage,
  heatingImage,
  ventilationImage,
];

const Hero = () => {
  const { t } = useTranslation();
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen">
      {images.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000
            ${index === currentImage ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={image}
            alt="Hidramont services"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        </div>
      ))}
      
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="absolute inset-0 flex items-center">
        <div className="bg-white/95 backdrop-blur-sm p-6 md:p-12 max-w-xl mx-4 md:ml-16 lg:ml-24 border-l-4 border-accent-500">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
            HIDRAMONT
          </h1>
          <p className="text-base md:text-xl text-gray-600">
            {t('hero.subtitle')}
          </p>
          <div className="mt-8 flex space-x-2">
            <div className="h-1 w-12 bg-primary-500" />
            <div className="h-1 w-12 bg-accent-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;