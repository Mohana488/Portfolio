import React, { useEffect } from 'react';
import { Download, ExternalLink, Printer, X } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_TIMELINE, PROFILE, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  onDownloadPdf
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC]">
          <div>
            <h2 id="resume-modal-title" className="text-base font-bold text-slate-900">
              Resume — {PROFILE.name}
            </h2>
            <p className="text-xs text-slate-500">
              {PROFILE.title}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {PROFILE.googleDriveResumeUrl && (
              <a
                href={PROFILE.googleDriveResumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Google Drive</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Document Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-800">
          <div className="border-b border-slate-200 pb-5">
            <h3 className="text-2xl font-bold text-slate-900">{PROFILE.name}</h3>
            <p className="text-sm font-semibold text-[#1D4ED8] mt-1">{PROFILE.title}</p>
            <p className="text-xs text-slate-600 mt-2">
              {PROFILE.location} · {PROFILE.phoneFormatted} · {PROFILE.email} · github.com/{PROFILE.githubUsername}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wide text-[#1D4ED8] uppercase mb-2">
              Profile Summary
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">{PROFILE.heroIntro}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wide text-[#1D4ED8] uppercase mb-3">
              Education
            </h4>
            <div className="space-y-3">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.degree} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{edu.degree}</p>
                    <p className="text-xs text-slate-600">
                      {edu.institution} · {edu.universityOrBoard}
                    </p>
                  </div>
                  <span className="text-xs text-slate-500 shrink-0">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wide text-[#1D4ED8] uppercase mb-2">
              Technical Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
              <p><span className="font-semibold text-slate-900">Languages:</span> Python, Java, C, JavaScript</p>
              <p><span className="font-semibold text-slate-900">Frontend:</span> HTML5, CSS3, Bootstrap</p>
              <p><span className="font-semibold text-slate-900">Backend &amp; DB:</span> Django, Flask, MySQL</p>
              <p><span className="font-semibold text-slate-900">GenAI &amp; Tools:</span> Prompt Engineering, Git, GitHub, VS Code, MySQL Workbench</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wide text-[#1D4ED8] uppercase mb-3">
              Key Projects
            </h4>
            <div className="space-y-3">
              {PROJECTS.slice(0, 4).map((proj) => (
                <div key={proj.id}>
                  <p className="text-sm font-semibold text-slate-900">
                    {proj.title}{' '}
                    <span className="text-xs font-normal font-mono text-slate-500">
                      ({proj.technologies.join(', ')})
                    </span>
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {proj.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wide text-[#1D4ED8] uppercase mb-2">
              Certifications
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {CERTIFICATIONS.map((c) => (
                <li key={c.id}>
                  <span className="font-semibold text-slate-900">{c.title}</span> — {c.issuer} ({c.status})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
