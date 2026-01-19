// frontend/src/templates/CreativeTemplate.tsx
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
    <div className={`min-h-screen ${isDark ? 'bg-black' : 'bg-yellow-50'}`}>
      {/* Hero with Tilt */}
      <section className={`py-20 transform -rotate-1 ${isDark ? 'bg-yellow-200' : 'bg-black'}`}>
        <div className="max-w-6xl mx-auto px-6 transform rotate-1">
          <h1 className={`text-7xl font-black mb-4 ${isDark ? 'text-black' : 'text-yellow-200'}`}>
            {data.bio.name}
          </h1>
          <h2 className={`text-4xl font-bold mb-6 ${isDark ? 'text-gray-900' : 'text-yellow-100'}`}>
            {data.bio.role}
          </h2>
          <p className={`text-xl max-w-2xl ${isDark ? 'text-gray-800' : 'text-white'}`}>
            {data.bio.about}
          </p>
        </div>
      </section>

      {/* Skills with Rotation */}
      {data.skills.length > 0 && (
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={`text-5xl font-black mb-12 transform -rotate-2 inline-block ${
              isDark ? 'text-yellow-200' : 'text-black'
            }`}>
              What I Do
            </h3>
            <div className="flex flex-wrap gap-4 mt-8">
              {data.skills.map((skill, idx) => (
                <div
                  key={idx}
                  className={`px-6 py-4 font-black text-lg transform hover:scale-110 transition-transform ${
                    isDark 
                      ? 'bg-yellow-200 text-black' 
                      : 'bg-black text-yellow-100'
                  }`}
                  style={{ transform: `rotate(${(idx % 3 - 1) * 3}deg)` }}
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
        <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-black'}`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={`text-5xl font-black mb-12 transform rotate-2 inline-block ${
              isDark ? 'text-yellow-200' : 'text-yellow-200'
            }`}>
              My Work
            </h3>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              {data.projects.map((project, idx) => (
                <div
                  key={project.id}
                  className={`p-8 transform scale-100 hover:scale-95 transition-all ${
                    isDark 
                      ? 'bg-yellow-200 text-black' 
                      : 'bg-yellow-100 text-black'
                  }`}
                  style={{ transform: `rotate(${idx % 2 === 0 ? '2deg' : '-2deg'})` }}
                >
                  <h4 className="text-3xl font-black mb-4">{project.title}</h4>
                  <p className="text-lg mb-6">{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-block px-6 py-3 font-black transition-transform hover:scale-110 ${
                        isDark 
                          ? 'bg-black text-yellow-200' 
                          : 'bg-black text-yellow-200'
                      }`}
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
            <h3 className={`text-6xl font-black mb-12 transform -rotate-1 inline-block ${
              isDark ? 'text-yellow-200' : 'text-black'
            }`}>
              Let's Talk!
            </h3>
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              {data.socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 md:px-8 py-2 md:py-4 font-black text-2xl transform hover:scale-110 hover:rotate-6 transition-all ${
                    isDark 
                      ? 'bg-yellow-200 text-black' 
                      : 'bg-black text-yellow-200'
                  }`}
                  style={{ transform: `rotate(${(idx % 3 - 1) * 4}deg)` }}
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={`py-8 px-2 text-xs  text-center ${isDark ? 'bg-black' : 'bg-yellow-100'}`}>
        <p className={`font-bold ${isDark ? 'text-yellow-200' : 'text-black'}`}>
          © 2024 {data.bio.name} - Made with ❤️ and chaos
        </p>
      </footer>
    </div>
  );
};