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

// REPLACEMENT for getMinimalTemplate()

function getMinimalTemplate(): string {
  return `// frontend/src/templates/MinimalTemplate.tsx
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
    <div className={\`min-h-screen \${isDark ? 'bg-slate-900' : 'bg-white'}\`}>
      {/* Navigation */}
      <nav className={\`border-b \${isDark ? 'border-slate-700 bg-slate-900' : 'border-gray-200 bg-white'}\`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className={\`text-2xl font-semibold \${isDark ? 'text-white' : 'text-gray-900'}\`}>
              {data.bio.name}
            </h1>
            <div className="flex gap-6">
              <a href="#about" className={\`hover:underline \${isDark ? 'text-slate-300' : 'text-gray-700'}\`}>About</a>
              <a href="#skills" className={\`hover:underline \${isDark ? 'text-slate-300' : 'text-gray-700'}\`}>Skills</a>
              <a href="#projects" className={\`hover:underline \${isDark ? 'text-slate-300' : 'text-gray-700'}\`}>Projects</a>
              <a href="#contact" className={\`hover:underline \${isDark ? 'text-slate-300' : 'text-gray-700'}\`}>Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="about" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className={\`text-5xl font-bold mb-4 \${isDark ? 'text-white' : 'text-gray-900'}\`}>
              {data.bio.role}
            </h2>
            <p className={\`text-xl leading-relaxed \${isDark ? 'text-slate-300' : 'text-gray-600'}\`}>
              {data.bio.about}
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      {data.skills.length > 0 && (
        <section id="skills" className={\`py-20 \${isDark ? 'bg-slate-800' : 'bg-gray-50'}\`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={\`text-3xl font-bold mb-8 \${isDark ? 'text-white' : 'text-gray-900'}\`}>Skills</h3>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className={\`px-6 py-3 text-sm font-medium rounded \${isDark ? 'bg-slate-700 text-slate-200' : 'bg-white text-gray-700 shadow-sm'}\`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section id="projects" className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={\`text-3xl font-bold mb-12 \${isDark ? 'text-white' : 'text-gray-900'}\`}>Projects</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {data.projects.map(project => (
                <div
                  key={project.id}
                  className={\`p-8 rounded-lg \${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-gray-50 border border-gray-200'}\`}
                >
                  <h4 className={\`text-2xl font-semibold mb-3 \${isDark ? 'text-white' : 'text-gray-900'}\`}>
                    {project.title}
                  </h4>
                  <p className={\`mb-4 \${isDark ? 'text-slate-300' : 'text-gray-600'}\`}>
                    {project.description}
                  </p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={\`inline-flex items-center font-medium hover:underline \${isDark ? 'text-blue-400' : 'text-blue-600'}\`}
                    >
                      View Project →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      {data.socials.length > 0 && (
        <section id="contact" className={\`py-20 \${isDark ? 'bg-slate-800' : 'bg-gray-50'}\`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={\`text-3xl font-bold mb-8 \${isDark ? 'text-white' : 'text-gray-900'}\`}>Get In Touch</h3>
            <div className="flex flex-wrap gap-4">
              {data.socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={\`px-6 py-3 rounded font-medium \${isDark ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'}\`}
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className={\`py-8 border-t \${isDark ? 'border-slate-700' : 'border-gray-200'}\`}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className={\`text-sm \${isDark ? 'text-slate-400' : 'text-gray-600'}\`}>
            © 2024 {data.bio.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
`;
}


// REPLACEMENT for getModernTemplate()

function getModernTemplate(): string {
  return `// frontend/src/templates/ModernTemplate.tsx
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
    <div className={\`min-h-screen \${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50'}\`}>
      {/* Hero with Gradient */}
      <section className={\`\${isDark ? 'bg-gradient-to-r from-purple-900 to-pink-900' : 'bg-gradient-to-r from-purple-600 to-pink-600'} text-white py-24\`}>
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
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={\`text-4xl font-bold mb-12 \${isDark ? 'text-white' : 'text-gray-900'}\`}>
              Skills & Expertise
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {data.skills.map((skill, idx) => (
                <div
                  key={idx}
                  className={\`p-6 rounded-xl text-center font-semibold transform hover:scale-105 transition-transform \${isDark ? 'bg-gray-800 text-purple-400 shadow-lg' : 'bg-white text-purple-600 shadow-lg hover:shadow-xl'}\`}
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
        <section className={\`py-20 \${isDark ? 'bg-gray-800' : 'bg-white'}\`}>
          <div className="max-w-6xl mx-auto px-6">
            <h3 className={\`text-4xl font-bold mb-12 \${isDark ? 'text-white' : 'text-gray-900'}\`}>
              Featured Projects
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.projects.map((project) => (
                <div
                  key={project.id}
                  className={\`rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow \${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-pink-50'}\`}
                >
                  <div className="p-8">
                    <h4 className={\`text-2xl font-bold mb-4 \${isDark ? 'text-white' : 'text-gray-900'}\`}>
                      {project.title}
                    </h4>
                    <p className={\`mb-6 leading-relaxed \${isDark ? 'text-gray-300' : 'text-gray-700'}\`}>
                      {project.description}
                    </p>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={\`inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors \${isDark ? 'bg-purple-600 text-white hover:bg-purple-700' : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'}\`}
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
        <section className={\`py-20 \${isDark ? 'bg-gradient-to-r from-purple-900 to-pink-900' : 'bg-gradient-to-r from-purple-600 to-pink-600'} text-white\`}>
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
                  className={\`px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-110 \${isDark ? 'bg-gray-900 text-purple-400 hover:bg-gray-800' : 'bg-white text-purple-600 hover:shadow-2xl'}\`}
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={\`py-8 \${isDark ? 'bg-gray-900' : 'bg-white'}\`}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className={\`\${isDark ? 'text-gray-400' : 'text-gray-600'}\`}>
            © 2024 {data.bio.name}. Crafted with passion.
          </p>
        </div>
      </footer>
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
