// frontend/src/components/Builder.tsx

import React, { useState } from 'react';
import type { PortfolioData, Template, Theme, Project, SocialLink } from '../types/portfolio';
import { Link } from 'react-router';

interface Props {
  data: PortfolioData;
  template: Template;
  theme: Theme;
  onDataChange: (data: PortfolioData) => void;
  onTemplateChange: (template: Template) => void;
  onThemeChange: (theme: Theme) => void;
  onExport: () => void;
  isExporting: boolean;
}

export const Builder: React.FC<Props> = ({
  data,
  onDataChange,
  onExport,
  isExporting
}) => {
  const [skillInput, setSkillInput] = useState('');
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    bio: true,
    skills: false,
    projects: false,
    socials: false
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateBio = (field: keyof typeof data.bio, value: string) => {
    onDataChange({
      ...data,
      bio: { ...data.bio, [field]: value }
    });
  };

  const addSkill = () => {
    if (skillInput.trim() && !data.skills.includes(skillInput.trim() )) {
      onDataChange({
        ...data,
        skills: [...data.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
    else return alert('Skill already exists or is empty.');
  };

  const removeSkill = (index: number) => {
    onDataChange({
      ...data,
      skills: data.skills.filter((_, i) => i !== index)
    });
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: 'New Project',
      description: 'Describe your project here',
      link: ''
    };
    onDataChange({
      ...data,
      projects: [...data.projects, newProject]
    });
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    onDataChange({
      ...data,
      projects: data.projects.map(p =>
        p.id === id ? { ...p, [field]: value } : p
      )
    });
  };

  const removeProject = (id: string) => {
    onDataChange({
      ...data,
      projects: data.projects.filter(p => p.id !== id)
    });
  };

  const addSocial = () => {
    const newSocial: SocialLink = {
      platform: 'Platform',
      url: 'https://'
    };
    onDataChange({
      ...data,
      socials: [...data.socials, newSocial]
    });
  };

  const updateSocial = (index: number, field: keyof SocialLink, value: string) => {
    onDataChange({
      ...data,
      socials: data.socials.map((s, i) =>
        i === index ? { ...s, [field]: value } : s
      )
    });
  };

  const removeSocial = (index: number) => {
    onDataChange({
      ...data,
      socials: data.socials.filter((_, i) => i !== index)
    });
  };

  return (
    <div className="h-full overflow-auto bg-gray-50">
      <div className="max-w-3xl mx-auto p-6 space-y-4">
        {/* Header */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Portfolio Builder</h1>
          <p className="text-gray-600">Create your professional portfolio</p>
        </div>

        {/* Bio Accordion */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <button
            onClick={() => toggleSection('bio')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">Bio Information</h2>
            </div>
            <svg
              className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${openSections.bio ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${openSections.bio ? 'max-h-[800px]' : 'max-h-0'}`}>
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="pt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={data.bio.name}
                  onChange={(e) => updateBio('name', e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                <input
                  type="text"
                  value={data.bio.role}
                  onChange={(e) => updateBio('role', e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="e.g., Full-Stack Developer"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">About</label>
                <textarea
                  value={data.bio.about}
                  onChange={(e) => updateBio('about', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Skills Accordion */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <button
            onClick={() => toggleSection('skills')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">Skills</h2>
            </div>
            <svg
              className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${openSections.skills ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${openSections.skills ? 'max-h-[600px]' : 'max-h-0'}`}>
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex gap-2 pt-4">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="Add a skill (press Enter)"
                  className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  onClick={addSkill}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium border border-blue-200"
                  >
                    <span>{skill}</span>
                    <button
                      onClick={() => removeSkill(idx)}
                      className="text-blue-600 hover:text-blue-800 font-bold text-lg leading-none"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Projects Accordion */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <button
            onClick={() => toggleSection('projects')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div>
                <h2 className="text-xl text-left font-bold text-gray-900">Projects</h2>
                <p className="text-xs text-gray-500 mt-0.5">Click on any project to edit it</p>
              </div>
            </div>
            <svg
              className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${openSections.projects ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${openSections.projects ? 'max-h-[2000px]' : 'max-h-0'}`}>
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex justify-between items-center pt-4">
                <p className="text-sm text-gray-600">
                  {data.projects.length === 0 ? 'No projects yet' : `${data.projects.length} project${data.projects.length === 1 ? '' : 's'}`}
                </p>
                <button
                  onClick={addProject}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
                >
                  + Add New Project
                </button>
              </div>
              
              {data.projects.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p className="text-sm">Click "Add New Project" to showcase your work</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {data.projects.map((project, index) => (
                    <div key={project.id} className="p-5 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold">
                            {index + 1}
                          </span>
                          <h3 className="font-semibold text-gray-900 text-sm">Edit Project</h3>
                        </div>
                        <button
                          onClick={() => removeProject(project.id)}
                          className="px-3 py-1 text-red-600 hover:text-white hover:bg-red-600 rounded font-semibold text-xs transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                      
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                          Project Title *
                        </label>
                        <input
                          type="text"
                          value={project.title}
                          onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                          placeholder="e.g., E-Commerce Platform"
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                          Description *
                        </label>
                        <textarea
                          value={project.description}
                          onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                          placeholder="Describe what you built, the technologies used, and the impact..."
                          rows={3}
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                          Project Link (Optional)
                        </label>
                        <input
                          type="url"
                          value={project.link || ''}
                          onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                          placeholder="https://github.com/username/project or https://myproject.com"
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <p className="text-xs text-gray-500 mt-1">Add a GitHub repo, live demo, or case study link</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Social Links Accordion */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <button
            onClick={() => toggleSection('socials')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">Social Links</h2>
            </div>
            <svg
              className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${openSections.socials ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${openSections.socials ? 'max-h-[1000px]' : 'max-h-0'}`}>
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex justify-between items-center pt-4">
                <p className="text-sm text-gray-600">Connect with your audience</p>
                <button
                  onClick={addSocial}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
                >
                  + Add Link
                </button>
              </div>
              {data.socials.map((social, idx) => (
                <div key={idx} className="p-5 bg-gray-50 rounded-lg border-2 border-gray-200 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-900 text-lg">Social Profile</h3>
                    <button
                      onClick={() => removeSocial(idx)}
                      className="px-3 py-1 text-red-600 hover:text-white hover:bg-red-600 rounded font-semibold text-sm transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Platform</label>
                    <input
                      type="text"
                      value={social.platform}
                      onChange={(e) => updateSocial(idx, 'platform', e.target.value)}
                      placeholder="e.g., GitHub, LinkedIn, Twitter"
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">URL</label>
                    <input
                      type="text"
                      value={social.url}
                      onChange={(e) => updateSocial(idx, 'url', e.target.value)}
                      placeholder="https://..."
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Button */}
        <div className="pb-8">
          <button
            onClick={onExport}
            disabled={isExporting}
            className={`w-full px-6 py-4 rounded-lg font-bold text-lg text-white transition-all shadow-lg ${
              isExporting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transform hover:scale-[1.02]'
            }`}
          >
            {isExporting ? '⏳ Exporting...' : '📦 Export Portfolio'}
          </button>
        </div>

        {/* Roaster */}
        <div className='pb-8'>
          <button className='w-full px-6 py-4 rounded-lg font-bold text-lg text-white transition-all shadow-lg bg-gradient-to-r from-yellow-500 to-red-500 hover:from-yellow-600 hover:to-red-600 transform hover:scale-[1.02]'>
            <Link to="/roast">
            Roast My Code!
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
};

  
/* frontend/src/components/Builder.tsx

import React, { useState } from 'react';
import type { PortfolioData, Template, Theme, Project, SocialLink } from '../types/portfolio';

interface Props {
  data: PortfolioData;
  template: Template;
  theme: Theme;
  onDataChange: (data: PortfolioData) => void;
  onTemplateChange: (template: Template) => void;
  onThemeChange: (theme: Theme) => void;
  onExport: () => void;
  isExporting: boolean;
}

export const Builder: React.FC<Props> = ({
  data,
  onDataChange,
  onExport,
  isExporting
}) => {
  const [skillInput, setSkillInput] = useState('');
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    bio: true,
    skills: false,
    projects: false,
    socials: false
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateBio = (field: keyof typeof data.bio, value: string) => {
    onDataChange({
      ...data,
      bio: { ...data.bio, [field]: value }
    });
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      onDataChange({
        ...data,
        skills: [...data.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
  };

  const removeSkill = (index: number) => {
    onDataChange({
      ...data,
      skills: data.skills.filter((_, i) => i !== index)
    });
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: 'New Project',
      description: 'Describe your project here',
      link: ''
    };
    onDataChange({
      ...data,
      projects: [...data.projects, newProject]
    });
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    onDataChange({
      ...data,
      projects: data.projects.map(p =>
        p.id === id ? { ...p, [field]: value } : p
      )
    });
  };

  const removeProject = (id: string) => {
    onDataChange({
      ...data,
      projects: data.projects.filter(p => p.id !== id)
    });
  };

  const addSocial = () => {
    const newSocial: SocialLink = {
      platform: 'Platform',
      url: 'https://'
    };
    onDataChange({
      ...data,
      socials: [...data.socials, newSocial]
    });
  };

  const updateSocial = (index: number, field: keyof SocialLink, value: string) => {
    onDataChange({
      ...data,
      socials: data.socials.map((s, i) =>
        i === index ? { ...s, [field]: value } : s
      )
    });
  };

  const removeSocial = (index: number) => {
    onDataChange({
      ...data,
      socials: data.socials.filter((_, i) => i !== index)
    });
  };

  return (
    <div className="h-full overflow-auto bg-gray-50">
      <div className="max-w-3xl mx-auto p-6 space-y-4">
        {/* Header *
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Portfolio Builder</h1>
          <p className="text-gray-600">Create your professional portfolio</p>
        </div>

        {/* Bio Accordion *
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <button
            onClick={() => toggleSection('bio')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">Bio Information</h2>
            </div>
            <svg
              className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${openSections.bio ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${openSections.bio ? 'max-h-[800px]' : 'max-h-0'}`}>
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="pt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={data.bio.name}
                  onChange={(e) => updateBio('name', e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                <input
                  type="text"
                  value={data.bio.role}
                  onChange={(e) => updateBio('role', e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="e.g., Full-Stack Developer"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">About</label>
                <textarea
                  value={data.bio.about}
                  onChange={(e) => updateBio('about', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Skills Accordion *
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <button
            onClick={() => toggleSection('skills')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">Skills</h2>
            </div>
            <svg
              className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${openSections.skills ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${openSections.skills ? 'max-h-[600px]' : 'max-h-0'}`}>
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex gap-2 pt-4">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="Add a skill (press Enter)"
                  className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  onClick={addSkill}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium border border-blue-200"
                  >
                    <span>{skill}</span>
                    <button
                      onClick={() => removeSkill(idx)}
                      className="text-blue-600 hover:text-blue-800 font-bold text-lg leading-none"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Projects Accordion *
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <button
            onClick={() => toggleSection('projects')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">Projects</h2>
            </div>
            <svg
              className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${openSections.projects ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${openSections.projects ? 'max-h-[2000px]' : 'max-h-0'}`}>
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex justify-between items-center pt-4">
                <p className="text-sm text-gray-600">Showcase your best work</p>
                <button
                  onClick={addProject}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
                >
                  + Add Project
                </button>
              </div>
              {data.projects.map((project) => (
                <div key={project.id} className="p-5 bg-gray-50 rounded-lg border-2 border-gray-200 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-900 text-lg">Project Details</h3>
                    <button
                      onClick={() => removeProject(project.id)}
                      className="px-3 py-1 text-red-600 hover:text-white hover:bg-red-600 rounded font-semibold text-sm transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Title</label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                      placeholder="Project title"
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                    <textarea
                      value={project.description}
                      onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                      placeholder="Describe your project"
                      rows={3}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Link (Optional)</label>
                    <input
                      type="text"
                      value={project.link || ''}
                      onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                      placeholder="https://github.com/username/project"
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Links Accordion *
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <button
            onClick={() => toggleSection('socials')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">Social Links</h2>
            </div>
            <svg
              className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${openSections.socials ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${openSections.socials ? 'max-h-[1000px]' : 'max-h-0'}`}>
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex justify-between items-center pt-4">
                <p className="text-sm text-gray-600">Connect with your audience</p>
                <button
                  onClick={addSocial}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
                >
                  + Add Link
                </button>
              </div>
              {data.socials.map((social, idx) => (
                <div key={idx} className="p-5 bg-gray-50 rounded-lg border-2 border-gray-200 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-900 text-lg">Social Profile</h3>
                    <button
                      onClick={() => removeSocial(idx)}
                      className="px-3 py-1 text-red-600 hover:text-white hover:bg-red-600 rounded font-semibold text-sm transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Platform</label>
                    <input
                      type="text"
                      value={social.platform}
                      onChange={(e) => updateSocial(idx, 'platform', e.target.value)}
                      placeholder="e.g., GitHub, LinkedIn, Twitter"
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">URL</label>
                    <input
                      type="text"
                      value={social.url}
                      onChange={(e) => updateSocial(idx, 'url', e.target.value)}
                      placeholder="https://..."
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Button *
        <div className="pb-8">
          <button
            onClick={onExport}
            disabled={isExporting}
            className={`w-full px-6 py-4 rounded-lg font-bold text-lg text-white transition-all shadow-lg ${
              isExporting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transform hover:scale-[1.02]'
            }`}
          >
            {isExporting ? '⏳ Exporting...' : '📦 Export Portfolio'}
          </button>
        </div>
      </div>
    </div>
  );
};*/

  