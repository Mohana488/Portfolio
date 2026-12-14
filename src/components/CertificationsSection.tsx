import React, { useState } from 'react';
import { Award, ExternalLink, Eye, X } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../data/portfolioData';

const CertificateArtwork: React.FC<{ cert: CertificationItem }> = ({ cert }) => (
  <svg
    viewBox="0 0 400 220"
    className="w-full h-full"
    role="img"
    aria-label={`${cert.title} certificate emblem`}
  >
    <rect width="400" height="220" fill="#F8FAFC" />
    <rect
      x="14"
      y="14"
      width="372"
      height="192"
      rx="8"
      fill="#FFFFFF"
      stroke="#E2E8F0"
      strokeWidth="1.5"
    />
    <rect
      x="22"
      y="22"
      width="356"
      height="176"
      rx="4"
      fill="none"
      stroke={cert.accentColor}
      strokeOpacity="0.25"
      strokeWidth="1"
    />
    <text
      x="38"
      y="54"
      fill={cert.accentColor}
      fontSize="10"
      fontWeight="700"
      fontFamily="Plus Jakarta Sans, sans-serif"
      letterSpacing="1.4"
    >
      CERTIFICATE OF ACHIEVEMENT
    </text>
    <text
      x="38"
      y="84"
      fill="#0F172A"
      fontSize="16"
      fontWeight="700"
      fontFamily="Fraunces, Georgia, serif"
    >
      Mohana Yaddanapudi
    </text>
    <line x1="38" y1="98" x2="250" y2="98" stroke="#E2E8F0" strokeWidth="1" />
    <text
      x="38"
      y="120"
      fill="#334155"
      fontSize="11.5"
      fontWeight="600"
      fontFamily="Plus Jakarta Sans, sans-serif"
    >
      {cert.title.length > 42 ? `${cert.title.slice(0, 42)}...` : cert.title}
    </text>
    <text
      x="38"
      y="140"
      fill="#64748B"
      fontSize="10"
      fontFamily="Plus Jakarta Sans, sans-serif"
    >
      Issued by {cert.issuer}
    </text>
    <text
      x="38"
      y="174"
      fill={cert.accentColor}
      fontSize="10"
      fontWeight="600"
      fontFamily="Plus Jakarta Sans, sans-serif"
    >
      {cert.status}
    </text>
    {/* Official-style Vector Seal */}
    <circle cx="332" cy="144" r="28" fill={cert.accentColor} fillOpacity="0.1" />
    <circle
      cx="332"
      cy="144"
      r="22"
      fill="none"
      stroke={cert.accentColor}
      strokeWidth="1.75"
      strokeDasharray="3 2"
    />
    <path
      d="M324 144l5 5 11-11"
      fill="none"
      stroke={cert.accentColor}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CertificationsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
            Certifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Industry credentials &amp; structured training.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Verified technical learning milestones across full stack software development, industry skills frameworks, and data analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-16/9 w-full border-b border-slate-200 overflow-hidden">
                  <CertificateArtwork cert={cert} />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <Award className="w-3.5 h-3.5 shrink-0" style={{ color: cert.accentColor }} aria-hidden="true" />
                    <span className="font-medium text-slate-700">{cert.issuer}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {cert.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {cert.summary}
                  </p>

                  <p className="mt-4 text-xs font-mono text-slate-500">
                    {cert.skillsCovered.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors min-h-[40px] cursor-pointer"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Preview Certificate</span>
                </button>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors min-h-[40px]"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#1D4ED8]">{selectedCert.issuer}</p>
                <h3 id="cert-modal-title" className="text-xl font-bold text-slate-900 mt-1">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="w-10 h-10 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 rounded-xl overflow-hidden border border-slate-200">
              <CertificateArtwork cert={selectedCert} />
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed">{selectedCert.summary}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{selectedCert.credentialNote}</p>
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-600">{selectedCert.status}</span>
                {selectedCert.verificationUrl ? (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-500">
                    Credential document available upon recruiter request
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
