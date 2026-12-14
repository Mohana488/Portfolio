import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Eye, Layers, X } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

export interface GitHubRepoSummary {
  name: string;
  html_url: string;
  description: string | null;
}

interface ProjectsSectionProps {
  liveRepos: GitHubRepoSummary[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ liveRepos }) => {
  const [showAll, setShowAll] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, 3);

  const resolveGithubUrl = (project: ProjectItem): { url: string; matchedRepo: boolean } => {
    if (project.githubRepoSlug) {
      return { url: `${PROFILE.githubUrl}/${project.githubRepoSlug}`, matchedRepo: true };
    }
    const normalizedTitle = project.title.toLowerCase().replace(/[^a-z0-9]/g, '');
    const match = liveRepos.find((repo) => {
      const repoNorm = repo.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      return repoNorm.includes(normalizedTitle.slice(0, 8)) || normalizedTitle.includes(repoNorm);
    });
    if (match) {
      return { url: match.html_url, matchedRepo: true };
    }
    return { url: `${PROFILE.githubUrl}?tab=repositories`, matchedRepo: false };
  };

  return (
    <section id="projects" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
              Projects
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Selected full stack &amp; database applications.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Practical systems engineered with Python, Django, Flask, MySQL, and clean responsive interfaces.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
            Showing {visibleProjects.length} of {PROJECTS.length} projects
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project) => {
            const { url: githubLink, matchedRepo } = resolveGithubUrl(project);
            const imgBroken = Boolean(failedImages[project.id]);

            return (
              <article
                key={project.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  {/* Cover Image (4:3) */}
                  <div className="aspect-4/3 w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                    {!imgBroken ? (
                      <img
                        src={project.coverImage}
                        alt={`${project.title} project preview`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-slate-200">
                        <Layers className="w-8 h-8 text-[#1D4ED8] mb-2" aria-hidden="true" />
                        <p className="text-sm font-semibold text-slate-900">{project.title}</p>
                        <p className="text-xs text-slate-500 mt-1">{project.category}</p>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {project.title}
                    </h3>

                    {/* Always-visible description */}
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Unboxed Tech Stack Metadata */}
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-medium text-slate-500 mb-1">Technologies Used</p>
                      <p className="text-xs font-mono text-slate-700 leading-relaxed">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                  <a
                    href={githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={
                      matchedRepo
                        ? `Open ${project.title} repository on GitHub`
                        : `View repositories on ${PROFILE.githubUsername}'s GitHub profile`
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Demo Overview</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* View More / Show Less Button */}
        {PROJECTS.length > 3 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] rounded-lg transition-colors min-h-[44px] cursor-pointer"
            >
              <span>{showAll ? 'Show Fewer Projects' : `View More Projects (${PROJECTS.length - 3} more)`}</span>
              {showAll ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Project Architecture & Demo Overview Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#1D4ED8]">{activeProject.category}</p>
                <h3 id="project-modal-title" className="text-2xl font-bold text-slate-900 mt-1">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 aspect-16/10 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={activeProject.coverImage}
                alt={`${activeProject.title} interface preview`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Project Summary</h4>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {activeProject.shortDescription}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900">Architecture &amp; Role</h4>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {activeProject.architectureSummary}
                </p>
                <p className="mt-1.5 text-xs font-medium text-slate-500">
                  Role: {activeProject.role}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900">Key Functional Highlights</h4>
                <ul className="mt-2 space-y-2">
                  {activeProject.highlights.map((item, i) => (
                    <li key={i} className="text-sm text-slate-600 flex items-start gap-2.5">
                      <span className="text-[#1D4ED8] font-bold mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-mono text-slate-600">
                  {activeProject.technologies.join(' · ')}
                </p>
                <a
                  href={resolveGithubUrl(activeProject).url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>Explore on GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
