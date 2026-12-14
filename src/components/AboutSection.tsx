import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE, PROFILE } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Grounded in computer science, built for real-world software.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Narrative Introduction */}
          <div className="lg:col-span-5 space-y-5">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="text-base text-slate-600 leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-slate-500">Core Strength</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Python Full Stack Development
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Emerging Focus</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Generative AI &amp; Prompting
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Education Timeline (Latest First) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-slate-900">Education Timeline</h3>
              </div>
              <span className="text-xs font-medium text-slate-500">Latest Qualification First</span>
            </div>

            <ol className="relative space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
              {EDUCATION_TIMELINE.map((entry, idx) => (
                <li key={entry.degree} className="relative pl-9">
                  <span
                    className={`absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full border-2 flex items-center justify-center ${
                      idx === 0
                        ? 'bg-[#1D4ED8] border-[#1D4ED8]'
                        : 'bg-white border-slate-300'
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        idx === 0 ? 'bg-white' : 'bg-slate-400'
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base sm:text-lg font-semibold text-slate-900">
                      {entry.degree}
                    </h4>
                    <span className="text-xs font-medium text-slate-500">
                      {entry.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-[#1D4ED8]">
                    {entry.institution}
                    {entry.universityOrBoard ? ` · ${entry.universityOrBoard}` : ''}
                  </p>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {entry.focus}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
