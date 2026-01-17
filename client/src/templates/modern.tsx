// frontend/src/templates/ModernTemplate.tsx
// Design: Bold & Vibrant - Gradients, cards, modern aesthetics

import React from 'react';
import type { PortfolioData, Theme } from '../types/portfolio';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const ModernTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  
  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50'}`}>
      {/* Hero with Gradient */}
      <section className={`${isDark ? 'bg-gradient-to-r from-purple-900 to-pink-900' : 'bg-gradient-to-r from-purple-600 to-pink-600'} text-white py-24`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-bold mb-6">{data.bio.name}</h1>
            <h2 className="text-3xl font-semibold mb-6 opacity-90">{data.bio.role}</h2>
            <p className="text-xl leading-relaxed opacity-90">{data.bio.about}</p>
          </div>
        </div>
      </section>

      {/* Skills Cards */}
      {data.skills.length > 0 && (
        <section className="py-10">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={`text-4xl font-bold mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Skills & Expertise
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {data.skills.map((skill, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl text-center font-semibold transform hover:scale-105 transition-transform ${
                    isDark 
                      ? 'bg-gray-800 text-purple-400 shadow-lg' 
                      : 'bg-white text-purple-600 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Grid */}
      {data.projects.length > 0 && (
        <section className={`py-20 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={`text-4xl font-bold mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Featured Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {data.projects.map((project) => (
                <div
                  key={project.id}
                  className={`rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:scale-105 transition-shadow ${
                    isDark ? 'bg-gray-900 hover:bg-gray-700' : 'bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-200 hover:to-pink-300'
                  }`}
                >
                  <div className="p-8">
                    <h4 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {project.title}
                    </h4>
                    <p className={`mb-6 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {project.description}
                    </p>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors ${
                          isDark 
                            ? 'bg-purple-600 text-white hover:bg-purple-700' 
                            : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                        }`}
                      >
                        View Project
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      {data.socials.length > 0 && (
        <section className={`py-10 ${isDark ? 'bg-gradient-to-r from-purple-900 to-pink-900' : 'bg-gradient-to-r from-purple-600 to-pink-600'} text-white`}>
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h3 className="text-4xl font-bold mb-8">Let's Connect!</h3>
            <p className="text-xl mb-12 opacity-90">Find me on these platforms</p>
            <div className="flex flex-wrap justify-center gap-6">
              {data.socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-110 ${
                    isDark 
                      ? 'bg-gray-900 text-purple-400 hover:bg-gray-800' 
                      : 'bg-white text-purple-600 hover:shadow-2xl'
                  }`}
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={`py-8 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            © 2024 {data.bio.name}. Crafted with passion.
          </p>
        </div>
      </footer>
    </div>
  );
};