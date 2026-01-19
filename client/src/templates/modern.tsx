// frontend/src/templates/ModernTemplate.tsx
// Design: Bold, vibrant, gradient-heavy - modern and energetic

import React from 'react';
import type { PortfolioData, Theme } from '../types/portfolio';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const ModernTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  
  return (
    <div className={`min-h-screen transition-colors duration-500 relative overflow-hidden ${
      isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50'
    }`}>
      {/* Animated background gradients */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 ${
          isDark ? 'bg-blue-600' : 'bg-blue-400'
        }`} style={{ animation: 'blob 7s infinite' }} />
        <div className={`absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 ${
          isDark ? 'bg-purple-600' : 'bg-purple-400'
        }`} style={{ animation: 'blob 7s infinite 2s' }} />
        <div className={`absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 ${
          isDark ? 'bg-pink-600' : 'bg-pink-400'
        }`} style={{ animation: 'blob 7s infinite 4s' }} />
      </div>

      <main className="relative max-w-6xl mx-auto px-6 py-16 lg:py-24">
        {/* Bio - Hero Section */}
        <section className="relative mb-2 text-center py-20">
          <div className="space-y-6">
            <h1 className={`text-6xl md:text-7xl font-black tracking-tight bg-gradient-to-r ${
              isDark 
                ? 'from-blue-400 via-purple-400 to-pink-400' 
                : 'from-blue-600 via-purple-600 to-pink-600'
            } bg-clip-text text-transparent`} style={{ 
              backgroundSize: '200% 200%',
              animation: 'gradient 3s ease infinite'
            }}>
              {data.bio.name}
            </h1>
            <p className={`text-2xl md:text-3xl font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {data.bio.role}
            </p>
          </div>
          
          <p className={`mt-8 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {data.bio.about}
          </p>
        </section>

        {/* Skills - Modern Pills with Glow */}
        {data.skills.length > 0 && (
          <section className="mt-10">
            <h2 className={`text-3xl font-bold mb-8 text-center bg-gradient-to-r ${
              isDark 
                ? 'from-blue-400 to-purple-400' 
                : 'from-blue-600 to-purple-600'
            } bg-clip-text text-transparent`}>
              Skills & Expertise
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className={`
                    group relative px-6 py-3 font-semibold rounded-2xl 
                    transition-all duration-300 hover:scale-110 hover:-translate-y-1 cursor-default
                    ${isDark 
                      ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 text-blue-200 border border-blue-700/50 hover:border-blue-500' 
                      : 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-800 border border-blue-200 hover:border-blue-400 shadow-md hover:shadow-xl'
                    }
                  `}
                >
                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 ${
                    isDark ? 'bg-blue-500/20' : 'bg-blue-400/30'
                  }`} />
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects - Card Grid with Hover Effects */}
        {data.projects.length > 0 && (
          <section className="mt-14">
            <h2 className={`text-3xl font-bold mb-12 text-center bg-gradient-to-r ${
              isDark 
                ? 'from-purple-400 to-pink-400' 
                : 'from-purple-600 to-pink-600'
            } bg-clip-text text-transparent`}>
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {data.projects.map((project) => (
                <article
                  key={project.id}
                  className={`
                    group relative rounded-3xl p-8 
                    transition-all duration-500 hover:-translate-y-2 overflow-hidden
                    ${isDark 
                      ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 hover:border-purple-500/50' 
                      : 'bg-white border border-slate-200 hover:border-purple-300 shadow-lg hover:shadow-2xl'
                    }
                  `}
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${
                    isDark ? 'from-blue-500 to-purple-500' : 'from-blue-400 to-purple-400'
                  }`} />
                  
                  <div className="relative z-10">
                    <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {project.title}
                    </h3>
                    <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {project.description}
                    </p>
                    
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`
                          inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold
                          transition-all duration-300 hover:scale-105
                          ${isDark 
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-500 hover:to-purple-500' 
                            : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 shadow-md hover:shadow-lg'
                          }
                        `}
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        <span>View Project</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Socials - Floating Pills */}
        {data.socials.length > 0 && (
          <section className="mt-10 py-16 text-center">
            <h2 className={`text-3xl font-bold mb-10 bg-gradient-to-r ${
              isDark 
                ? 'from-pink-400 to-purple-400' 
                : 'from-pink-600 to-purple-600'
            } bg-clip-text text-transparent`}>
              Let's Connect
            </h2>
            <div className="flex justify-center flex-wrap gap-4">
              {data.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
                    group inline-flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold
                    transition-all duration-300 hover:scale-110 hover:-translate-y-1
                    ${isDark 
                      ? 'bg-gradient-to-r from-pink-900/50 to-purple-900/50 text-pink-200 border border-pink-700/50 hover:border-pink-500' 
                      : 'bg-gradient-to-r from-pink-50 to-purple-50 text-pink-800 border border-pink-200 hover:border-pink-400 shadow-md hover:shadow-xl'
                    }
                  `}
                >
                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 ${
                    isDark ? 'bg-pink-500/20' : 'bg-pink-400/30'
                  }`} />
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  <span>{social.platform}</span>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      
      {/* Add animations CSS */}
      <style>{`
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
      `}</style>
    </div>
  );
};