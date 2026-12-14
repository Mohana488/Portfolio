import React, { useState } from 'react';
import { SKILL_CATEGORIES, SKILLS, SkillCategory } from '../data/portfolioData';
import { SkillBrandLogo } from './BrandIcons';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
              Skills &amp; Tools
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Full stack engineering tools and Generative AI skills.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Practical experience across Python backend frameworks, relational databases, responsive web interfaces, and modern developer tooling.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl w-fit mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
              selectedCategory === 'All'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                selectedCategory === category
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-5 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 p-2">
                      <SkillBrandLogo id={skill.id} className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {skill.category}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-3.5 text-sm text-slate-600 leading-relaxed">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-200/80">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-slate-700">{skill.levelLabel}</span>
                  <span className="font-mono tabular-nums text-slate-500">
                    {skill.levelPercent}%
                  </span>
                </div>
                <div
                  className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={skill.levelPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} proficiency`}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${skill.levelPercent}%`,
                      backgroundColor: skill.brandColor
                    }}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
