// frontend/src/templates/MinimalTemplate.tsx
// Design: Professional Minimal - Clean lines, elegant spacing, sophisticated

import React from 'react';
import type { PortfolioData, Theme } from '../types/portfolio';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const MinimalTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  
  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
      {/* Navigation */}
      <nav className={`border-b ${isDark ? 'border-slate-700 bg-slate-900' : 'border-gray-200 bg-white'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className={`text-2xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {data.bio.name}
            </h1>
            <div className="flex gap-6">
              <a href="#about" className={`hover:underline ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>About</a>
              <a href="#skills" className={`hover:underline ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>Skills</a>
              <a href="#projects" className={`hover:underline ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>Projects</a>
              <a href="#contact" className={`hover:underline ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className={`py-20 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className={`text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {data.bio.role}
            </h2>
            <p className={`text-xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>
              {data.bio.about}
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      {data.skills.length > 0 && (
        <section id="skills" className={`py-10 ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>Skills</h3>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className={`px-6 py-3 text-sm font-medium rounded ${
                    isDark 
                      ? 'bg-slate-700 text-slate-200' 
                      : 'bg-white text-gray-700 shadow-sm'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {data.projects.length > 0 && (
        <section id="projects" className={`py-20 ${isDark ? 'bg-slate-900 group-hover:bg-slate-800' : 'bg-white group-hover:bg-gray-100'}`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={`text-3xl font-bold mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}>Projects</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {data.projects.map((project) => (
                <div
                  key={project.id}
                  className={`p-8 rounded-lg ${
                    isDark ? 'bg-slate-800 border border-slate-700 hover:bg-slate-700' : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <h4 className={`text-2xl font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {project.title}
                  </h4>
                  <p className={`mb-4 leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>
                    {project.description}
                  </p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center font-medium hover:underline ${
                        isDark ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-gray-700'
                      }`}
                    >
                      View Project
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {data.socials.length > 0 && (
        <section id="contact" className={`py-10 ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>Get In Touch</h3>
            <div className="flex flex-wrap gap-4">
              {data.socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-3 rounded font-medium transition-colors ${
                    isDark 
                      ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' 
                      : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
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
      <footer className={`py-8 border-t ${isDark ? 'border-slate-700 bg-slate-900' : 'border-gray-200 bg-white'}`}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
            © 2024 {data.bio.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};