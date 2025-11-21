import React from 'react';
import { Timeline } from './ui/timeline';
import { useTranslation } from '../hooks/useTranslation';
import counselingImage from '/assets/counseling2.jpg';
import housetourImage from '/assets/housetour2.jpg';
import planning1Image from '/assets/planning1(2).jpg';
import planning2Image from '/assets/planing2.jpg';
import work1Image from '/assets/work1.jpg';
import work2Image from '/assets/work2.jpg';
import finished1Image from '/assets/finished1.jpg';
import finished2Image from '/assets/finished2.jpeg';

const Process = () => {
  const { t } = useTranslation();

  const timelineData = [
    {
      sectionTitle: t('process.title'),
      sectionDescription: t('process.description'),
      title: t('process.consultation.title'),
      content: (
        <div>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            {t('process.consultation.description')}
          </p>
          <ul className="space-y-2 mb-8">
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.consultation.items.1')}
            </li>
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.consultation.items.2')}
            </li>
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.consultation.items.3')}
            </li>
          </ul>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={counselingImage}
              alt={t('process.consultation.images.counseling')}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-lg ring-1 ring-primary-500/10"
            />
            <img
              src={housetourImage}
              alt={t('process.consultation.images.tour')}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-lg ring-1 ring-primary-500/10"
            />
          </div>
        </div>
      ),
    },
    {
      title: t('process.planning.title'),
      content: (
        <div>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            {t('process.planning.description')}
          </p>
          <ul className="space-y-2 mb-8">
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.planning.items.1')}
            </li>
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.planning.items.2')}
            </li>
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.planning.items.3')}
            </li>
          </ul>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={planning1Image}
              alt={t('process.planning.images.planning')}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-lg"
            />
            <img
              src={planning2Image}
              alt={t('process.planning.images.offer')}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-lg"
            />
          </div>
        </div>
      ),
    },
    {
      title: t('process.execution.title'),
      content: (
        <div>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            {t('process.execution.description')}
          </p>
          <ul className="space-y-2 mb-8">
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.execution.items.1')}
            </li>
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.execution.items.2')}
            </li>
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.execution.items.3')}
            </li>
          </ul>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={work1Image}
              alt={t('process.execution.images.work')}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-lg"
            />
            <img
              src={work2Image}
              alt={t('process.execution.images.professional')}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-lg"
            />
          </div>
        </div>
      ),
    },
    {
      title: t('process.completion.title'),
      content: (
        <div>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            {t('process.completion.description')}
          </p>
          <ul className="space-y-2 mb-8">
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.completion.items.1')}
            </li>
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.completion.items.2')}
            </li>
            <li className="flex items-center text-gray-600 text-sm md:text-base">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
              {t('process.completion.items.3')}
            </li>
          </ul>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={finished1Image}
              alt={t('process.completion.images.testing')}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-lg"
            />
            <img
              src={finished2Image}
              alt={t('process.completion.images.final')}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-lg"
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full bg-white font-sans md:px-10">
      <Timeline data={timelineData} />
    </div>
  );
};

export default Process;