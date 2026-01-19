// frontend/src/templates/MinimalTemplate.tsx
// Design: Clean, professional, elegant - inspired by modern minimalism

import React from 'react';
import type { PortfolioData, Theme } from '../types/portfolio';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const MinimalTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-6 py-16 lg:py-24">
        {/* Bio Section */}
        <section className="mb-16">
          <div className="space-y-3">
            <h1 className={`text-5xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {data.bio.name}
            </h1>
            <p className={`text-xl font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {data.bio.role}
            </p>
          </div>
          <div className={`mt-6 max-w-2xl text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            {data.bio.about}
          </div>
        </section>

        {/* Skills Section */}
        {data.skills.length > 0 && (
          <section className="mt-16">
            <h2 className={`text-xs font-semibold uppercase tracking-widest mb-6 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Skills & Technologies
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className={`
                    px-4 py-2 text-sm font-medium rounded-lg
                    transition-all duration-300 hover:scale-105
                    ${isDark 
                      ? 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700' 
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }
                  `}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {data.projects.length > 0 && (
          <section className="mt-20">
            <h2 className={`text-xs font-semibold uppercase tracking-widest mb-8 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Selected Projects
            </h2>
            <div className="space-y-8">
              {data.projects.map((project) => (
                <article
                  key={project.id}
                  className={`
                    group rounded-2xl p-8 
                    transition-all duration-300 hover:-translate-y-1
                    ${isDark 
                      ? 'bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50' 
                      : 'bg-white hover:bg-slate-50 border border-slate-200 shadow-sm hover:shadow-md'
                    }
                  `}
                >
                  <h3 className={`text-xl font-semibold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {project.title}
                  </h3>
                  <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {project.description}
                  </p>
                  
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`
                        inline-flex items-center gap-2 text-sm font-medium transition-colors
                        ${isDark 
                          ? 'text-slate-300 hover:text-white' 
                          : 'text-slate-700 hover:text-slate-900'
                        }
                      `}
                    >
                      <span>View Project</span>
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Contact Section */}
        {data.socials.length > 0 && (
          <section className="mt-20 pt-12 border-t" style={{
            borderColor: isDark ? 'rgb(51 65 85)' : 'rgb(226 232 240)'
          }}>
            <h2 className={`text-xs font-semibold uppercase tracking-widest mb-6 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Let's Connect
            </h2>
            <ul className="flex flex-wrap gap-6 text-sm">
              {data.socials.map((social, idx) => (
                <li key={idx}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                      font-medium transition-colors inline-flex items-center gap-2
                      ${isDark 
                        ? 'text-slate-300 hover:text-white' 
                        : 'text-slate-700 hover:text-slate-900'
                      }
                    `}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span>{social.platform}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
};