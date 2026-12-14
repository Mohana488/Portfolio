import React, { useState } from 'react';
import { Download, ExternalLink, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroSectionProps {
  onViewResume: () => void;
  onDownloadResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onViewResume,
  onDownloadResume
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="home" className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-5">
                <span className="inline-flex items-center gap-1.5 text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true">·</span>
                <span>MCA Graduate</span>
                <span aria-hidden="true">·</span>
                <span>Available for Full-Time Roles</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 leading-[1.08]">
                {PROFILE.name}
              </h1>

              <p className="mt-4 text-lg sm:text-xl font-semibold text-[#1D4ED8]">
                {PROFILE.title}
              </p>

              <p className="mt-6 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
                {PROFILE.heroIntro}
              </p>
            </div>

            <div className="mt-9 space-y-6">
              {/* Primary & Secondary Resume Actions */}
              <div className="flex flex-wrap items-center gap-3.5">
                {PROFILE.googleDriveResumeUrl ? (
                  <a
                    href={PROFILE.googleDriveResumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <span>View Resume</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onViewResume}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <span>View Resume</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Download className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-5 pt-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mohana Yaddanapudi GitHub Profile"
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#1D4ED8] transition-colors py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
                >
                  <GitHubIcon className="w-5 h-5" />
                  <span>GitHub (@{PROFILE.githubUsername})</span>
                </a>

                <span className="text-slate-300" aria-hidden="true">|</span>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mohana Yaddanapudi LinkedIn Profile"
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#1D4ED8] transition-colors py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
                >
                  <LinkedInIcon className="w-5 h-5 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Aside: Professional Profile Photograph */}
          <aside className="lg:col-span-5 flex" aria-label="Profile photograph">
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[340px] sm:min-h-[420px]">
              {!imgFailed ? (
                <img
                  src={PROFILE.portraitImage}
                  alt="Portrait photograph of Mohana Yaddanapudi, Python Full Stack Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200">
                  <div className="w-20 h-20 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center text-2xl font-bold mb-4">
                    MY
                  </div>
                  <p className="text-base font-semibold text-slate-900">{PROFILE.name}</p>
                  <p className="text-sm text-slate-600 mt-1">{PROFILE.title}</p>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Full-Width Summary Row Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">Qualification</p>
            <p className="mt-1 text-base font-semibold text-slate-900">MCA Graduate</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Primary Stack</p>
            <p className="mt-1 text-base font-semibold text-slate-900">Python · Django · Flask</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Database &amp; AI</p>
            <p className="mt-1 text-base font-semibold text-slate-900">MySQL · Prompt Engineering</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Focus</p>
            <p className="mt-1 text-base font-semibold text-slate-900">Full Stack Web Engineering</p>
          </div>
        </div>
      </div>
    </section>
  );
};
