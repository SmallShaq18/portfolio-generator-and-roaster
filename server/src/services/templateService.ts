// backend/src/services/templateService.ts
// CRITICAL: These templates MUST exactly match the frontend templates

export function getTemplateComponent(template: string): string {
  switch (template) {
    case 'minimal':
      return getMinimalTemplate();
    case 'modern':
      return getModernTemplate();
    case 'creative':
      return getCreativeTemplate();
    default:
      return getMinimalTemplate();
  }
}

// EXACT COPY of frontend/src/templates/MinimalTemplate.tsx
export function getMinimalTemplate(): string {
  return `// MinimalTemplate.tsx
// Design: Clean, professional, elegant - inspired by modern minimalism

import React from 'react';
import type { PortfolioData, Theme } from './types';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const MinimalTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  
  return (
    <div className={\`min-h-screen transition-colors duration-300 \${isDark ? 'bg-slate-900' : 'bg-white'}\`}>
      <div className="max-w-4xl mx-auto px-6 py-16 lg:py-24">
        
        {/* Bio Section */}
        <section className="mb-16">
          <div className="space-y-3">
            <h1 className={\`text-5xl font-bold tracking-tight \${isDark ? 'text-white' : 'text-slate-900'}\`}>
              {data.bio.name}
            </h1>
            <p className={\`text-xl font-medium \${isDark ? 'text-slate-400' : 'text-slate-600'}\`}>
              {data.bio.role}
            </p>
          </div>
          <div className={\`mt-6 max-w-2xl text-base leading-relaxed \${isDark ? 'text-slate-300' : 'text-slate-700'}\`}>
            {data.bio.about}
          </div>
        </section>

        {/* Skills Section */}
        {data.skills.length > 0 && (
          <section className="mt-16">
            <h2 className={\`text-xs font-semibold uppercase tracking-widest mb-6 \${isDark ? 'text-slate-500' : 'text-slate-400'}\`}>
              Skills & Technologies
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className={\`
                    px-4 py-2 text-sm font-medium rounded-lg
                    transition-all duration-300 hover:scale-105
                    \${isDark
                      ? 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }
                  \`}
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
            <h2 className={\`text-xs font-semibold uppercase tracking-widest mb-8 \${isDark ? 'text-slate-500' : 'text-slate-400'}\`}>
              Selected Projects
            </h2>
            <div className="space-y-8">
              {data.projects.map((project) => (
                <article
                  key={project.id}
                  className={\`
                    group rounded-2xl p-8
                    transition-all duration-300 hover:-translate-y-1
                    \${isDark
                      ? 'bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50'
                      : 'bg-white hover:bg-slate-50 border border-slate-200 shadow-sm hover:shadow-md'
                    }
                  \`}
                >
                  <h3 className={\`text-xl font-semibold mb-3 \${isDark ? 'text-white' : 'text-slate-900'}\`}>
                    {project.title}
                  </h3>
                  <p className={\`text-base leading-relaxed mb-4 \${isDark ? 'text-slate-300' : 'text-slate-600'}\`}>
                    {project.description}
                  </p>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={\`
                        inline-flex items-center gap-2 text-sm font-medium transition-colors
                        \${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-900'}
                      \`}
                    >
                      <span>View Project</span>
                      <svg
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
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
          <section
            className="mt-20 pt-12 border-t"
            style={{
              borderColor: isDark ? 'rgb(51 65 85)' : 'rgb(226 232 240)',
            }}
          >
            <h2 className={\`text-xs font-semibold uppercase tracking-widest mb-6 \${isDark ? 'text-slate-500' : 'text-slate-400'}\`}>
              Let's Connect
            </h2>
            <ul className="flex flex-wrap gap-6 text-sm">
              {data.socials.map((social, idx) => (
                <li key={idx}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={\`
                      font-medium transition-colors inline-flex items-center gap-2
                      \${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-900'}
                    \`}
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
`;
}



// EXACT COPY of frontend/src/templates/ModernTemplate.tsx
export function getModernTemplate(): string {
  return `// ModernTemplate.tsx
// Design: Bold, vibrant, gradient-heavy - modern and energetic

import React from 'react';
import type { PortfolioData, Theme } from './types';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const ModernTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  
  return (
    <div className={\`min-h-screen transition-colors duration-500 relative overflow-hidden \${
      isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50'
    }\`}>
      {/* Animated background gradients */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div
          className={\`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 \${
            isDark ? 'bg-blue-600' : 'bg-blue-400'
          }\`}
          style={{ animation: 'blob 7s infinite' }}
        />
        <div
          className={\`absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 \${
            isDark ? 'bg-purple-600' : 'bg-purple-400'
          }\`}
          style={{ animation: 'blob 7s infinite 2s' }}
        />
        <div
          className={\`absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 \${
            isDark ? 'bg-pink-600' : 'bg-pink-400'
          }\`}
          style={{ animation: 'blob 7s infinite 4s' }}
        />
      </div>

      <main className="relative max-w-6xl mx-auto px-6 py-16 lg:py-24">
        {/* Bio - Hero Section */}
        <section className="relative mb-20 text-center py-20">
          <div className="space-y-6">
            <h1
              className={\`text-6xl md:text-7xl font-black tracking-tight bg-gradient-to-r \${
                isDark
                  ? 'from-blue-400 via-purple-400 to-pink-400'
                  : 'from-blue-600 via-purple-600 to-pink-600'
              } bg-clip-text text-transparent\`}
              style={{
                backgroundSize: '200% 200%',
                animation: 'gradient 3s ease infinite',
              }}
            >
              {data.bio.name}
            </h1>
            <p
              className={\`text-2xl md:text-3xl font-semibold \${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }\`}
            >
              {data.bio.role}
            </p>
          </div>

          <p
            className={\`mt-8 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed \${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }\`}
          >
            {data.bio.about}
          </p>
        </section>

        {/* Skills */}
        {data.skills.length > 0 && (
          <section className="mt-24">
            <h2
              className={\`text-3xl font-bold mb-8 text-center bg-gradient-to-r \${
                isDark ? 'from-blue-400 to-purple-400' : 'from-blue-600 to-purple-600'
              } bg-clip-text text-transparent\`}
            >
              Skills & Expertise
            </h2>

            <div className="flex flex-wrap justify-center gap-4">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className={\`
                    group relative px-6 py-3 font-semibold rounded-2xl
                    transition-all duration-300 hover:scale-110 hover:-translate-y-1 cursor-default
                    \${
                      isDark
                        ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 text-blue-200 border border-blue-700/50 hover:border-blue-500'
                        : 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-800 border border-blue-200 hover:border-blue-400 shadow-md hover:shadow-xl'
                    }
                  \`}
                >
                  <div
                    className={\`absolute inset-0 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 \${
                      isDark ? 'bg-blue-500/20' : 'bg-blue-400/30'
                    }\`}
                  />
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <section className="mt-24">
            <h2
              className={\`text-3xl font-bold mb-12 text-center bg-gradient-to-r \${
                isDark ? 'from-purple-400 to-pink-400' : 'from-purple-600 to-pink-600'
              } bg-clip-text text-transparent\`}
            >
              Featured Projects
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {data.projects.map((project) => (
                <article
                  key={project.id}
                  className={\`
                    group relative rounded-3xl p-8
                    transition-all duration-500 hover:-translate-y-2 overflow-hidden
                    \${
                      isDark
                        ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 hover:border-purple-500/50'
                        : 'bg-white border border-slate-200 hover:border-purple-300 shadow-lg hover:shadow-2xl'
                    }
                  \`}
                >
                  <div
                    className={\`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br \${
                      isDark ? 'from-blue-500 to-purple-500' : 'from-blue-400 to-purple-400'
                    }\`}
                  />

                  <div className="relative z-10">
                    <h3
                      className={\`text-2xl font-bold mb-4 \${
                        isDark ? 'text-white' : 'text-slate-900'
                      }\`}
                    >
                      {project.title}
                    </h3>
                    <p
                      className={\`text-base leading-relaxed mb-6 \${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }\`}
                    >
                      {project.description}
                    </p>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={\`
                          inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold
                          transition-all duration-300 hover:scale-105
                          \${
                            isDark
                              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-500 hover:to-purple-500'
                              : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 shadow-md hover:shadow-lg'
                          }
                        \`}
                      >
                        <span>View Project</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Socials */}
        {data.socials.length > 0 && (
          <section className="mt-24 py-16 text-center">
            <h2
              className={\`text-3xl font-bold mb-10 bg-gradient-to-r \${
                isDark ? 'from-pink-400 to-purple-400' : 'from-pink-600 to-purple-600'
              } bg-clip-text text-transparent\`}
            >
              Let's Connect
            </h2>

            <div className="flex justify-center flex-wrap gap-4">
              {data.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={\`
                    group inline-flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold
                    transition-all duration-300 hover:scale-110 hover:-translate-y-1
                    \${
                      isDark
                        ? 'bg-gradient-to-r from-pink-900/50 to-purple-900/50 text-pink-200 border border-pink-700/50 hover:border-pink-500'
                        : 'bg-gradient-to-r from-pink-50 to-purple-50 text-pink-800 border border-pink-200 hover:border-pink-400 shadow-md hover:shadow-xl'
                    }
                  \`}
                >
                  <span>{social.platform}</span>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      <style>{\`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      \`}</style>
    </div>
  );
};
`;
}



// REPLACEMENT for getCreativeTemplate()

function getCreativeTemplate(): string {
  return `// frontend/src/templates/CreativeTemplate.tsx
// Design: Playful & Artistic - Asymmetric layout, bold colors, creative flair

import React from 'react';
import type { PortfolioData, Theme } from '../types/portfolio';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const CreativeTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';

  return (
    <div className={\`min-h-screen \${isDark ? 'bg-black' : 'bg-yellow-50'}\`}>
      {/* Hero with Tilt */}
      <section className={\`py-20 transform -rotate-1 \${isDark ? 'bg-yellow-400' : 'bg-black'}\`}>
        <div className="max-w-6xl mx-auto px-6 transform rotate-1">
          <h1 className={\`text-7xl font-black mb-4 \${isDark ? 'text-black' : 'text-yellow-400'}\`}>
            {data.bio.name}
          </h1>
          <h2 className={\`text-4xl font-bold mb-6 \${isDark ? 'text-gray-900' : 'text-yellow-300'}\`}>
            {data.bio.role}
          </h2>
          <p className={\`text-xl max-w-2xl \${isDark ? 'text-gray-800' : 'text-white'}\`}>
            {data.bio.about}
          </p>
        </div>
      </section>

      {/* Skills with Rotation */}
      {data.skills.length > 0 && (
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={\`text-5xl font-black mb-12 transform -rotate-2 inline-block \${isDark ? 'text-yellow-400' : 'text-black'}\`}>
              What I Do
            </h3>
            <div className="flex flex-wrap gap-4 mt-8">
              {data.skills.map((skill, idx) => (
                <div
                  key={idx}
                  className={\`px-6 py-4 font-black text-lg transform hover:scale-110 transition-transform \${isDark ? 'bg-yellow-400 text-black' : 'bg-black text-yellow-400'}\`}
                  style={{ transform: \`rotate(\${(idx % 3 - 1) * 3}deg)\` }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Asymmetric */}
      {data.projects.length > 0 && (
        <section className={\`py-20 \${isDark ? 'bg-gray-900' : 'bg-black'}\`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={\`text-5xl font-black mb-12 transform rotate-2 inline-block \${isDark ? 'text-yellow-400' : 'text-yellow-400'}\`}>
              My Work
            </h3>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              {data.projects.map((project, idx) => (
                <div
                  key={project.id}
                  className={\`p-8 transform hover:scale-105 transition-all \${isDark ? 'bg-yellow-400 text-black' : 'bg-yellow-300 text-black'}\`}
                  style={{ transform: \`rotate(\${idx % 2 === 0 ? '2deg' : '-2deg'})\` }}
                >
                  <h4 className="text-3xl font-black mb-4">{project.title}</h4>
                  <p className="text-lg mb-6">{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={\`inline-block px-6 py-3 font-black transition-transform hover:scale-110 \${isDark ? 'bg-black text-yellow-400' : 'bg-black text-yellow-400'}\`}
                    >
                      CHECK IT OUT →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Bold */}
      {data.socials.length > 0 && (
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h3 className={\`text-6xl font-black mb-12 transform -rotate-1 inline-block \${isDark ? 'text-yellow-400' : 'text-black'}\`}>
              Let's Talk!
            </h3>
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              {data.socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={\`px-8 py-4 font-black text-2xl transform hover:scale-110 hover:rotate-6 transition-all \${isDark ? 'bg-yellow-400 text-black' : 'bg-black text-yellow-400'}\`}
                  style={{ transform: \`rotate(\${(idx % 3 - 1) * 4}deg)\` }}
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={\`py-8 text-center \${isDark ? 'bg-black' : 'bg-yellow-100'}\`}>
        <p className={\`font-bold \${isDark ? 'text-yellow-400' : 'text-black'}\`}>
          © 2024 {data.bio.name} - Made with ❤️ and chaos
        </p>
      </footer>
    </div>
  );
};
`;
}
