'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Education } from '@/lib/types';
import { Calendar, CheckCircle2 } from 'lucide-react';

interface EducationProps {
  educationList: Education[];
}

export default function EducationSection({ educationList }: EducationProps) {
  const { lang, t } = useLanguage();

  return (
    <section id="education" className="py-4">
      <div className="bento-card p-8 sm:p-10 bg-white dark:bg-[#141417]">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
              {t('Riwayat Pendidikan', 'Academic Background')}
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {t('Jejak perjalanan sekolah dan kejuruan', 'Educational milestones and timeline')}
            </p>
          </div>
        </div>

        {/* Timeline vertikal: urutan kronologis, dengan penanda status nyata. */}
        <ol className="relative border-l border-neutral-200 dark:border-neutral-800 ml-2 space-y-8">
          {educationList.map((edu, idx) => {
            const desc = lang === 'id' ? edu.description_id : edu.description_en;
            const isCurrent = idx === educationList.length - 1;

            return (
              <li key={edu.id || idx} className="pl-6 relative">
                <span
                  className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ${
                    isCurrent ? 'bg-blue-500' : 'bg-neutral-300 dark:bg-neutral-700'
                  }`}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                    <Calendar className="w-3 h-3 text-neutral-400" />
                    <span>{edu.period}</span>
                  </span>

                  {isCurrent && (
                    <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t('Aktif', 'Active')}</span>
                    </span>
                  )}
                </div>

                <h3 className="mt-1 text-base font-bold text-neutral-900 dark:text-white">
                  {edu.institution}
                </h3>

                <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                  {desc}
                </p>
              </li>
            );
          })}
        </ol>

      </div>
    </section>
  );
}
