// frontend/src/components/Builder.tsx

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
      </div>
    </div>
  );
};

  /*const updateBio = (field: keyof typeof data.bio, value: string) => {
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
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Portfolio Builder</h1>
          <p className="text-gray-600">Create your professional portfolio</p>
        </div>

        {/* Bio Accordion *
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('bio')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h2 className="text-xl font-bold text-gray-900">Bio</h2>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.bio ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {expandedSections.bio && (
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="pt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={data.bio.name}
                  onChange={(e) => updateBio('name', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                <input
                  type="text"
                  value={data.bio.role}
                  onChange={(e) => updateBio('role', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Full-Stack Developer"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">About</label>
                <textarea
                  value={data.bio.about}
                  onChange={(e) => updateBio('about', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Skills Accordion *
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('skills')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h2 className="text-xl font-bold text-gray-900">Skills</h2>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.skills ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {expandedSections.skills && (
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex gap-2 pt-4">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="Add a skill"
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium"
                  >
                    <span>{skill}</span>
                    <button
                      onClick={() => removeSkill(idx)}
                      className="text-blue-600 hover:text-blue-800 font-bold text-lg"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Projects Accordion *
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('projects')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h2 className="text-xl font-bold text-gray-900">Projects</h2>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.projects ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {expandedSections.projects && (
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex justify-between items-center pt-4">
                <p className="text-sm text-gray-600">Manage your projects</p>
                <button
                  onClick={addProject}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
                >
                  + Add Project
                </button>
              </div>
              {data.projects.map((project) => (
                <div key={project.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-900">Project Details</h3>
                    <button
                      onClick={() => removeProject(project.id)}
                      className="text-red-600 hover:text-red-700 text-sm font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                    placeholder="Project title"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    value={project.description}
                    onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                    placeholder="Project description"
                    rows={3}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                  <input
                    type="text"
                    value={project.link || ''}
                    onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                    placeholder="Project link (optional)"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Social Links Accordion *
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('socials')}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h2 className="text-xl font-bold text-gray-900">Social Links</h2>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.socials ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {expandedSections.socials && (
            <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
              <div className="flex justify-between items-center pt-4">
                <p className="text-sm text-gray-600">Add your social profiles</p>
                <button
                  onClick={addSocial}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
                >
                  + Add Link
                </button>
              </div>
              {data.socials.map((social, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-900">Social Link</h3>
                    <button
                      onClick={() => removeSocial(idx)}
                      className="text-red-600 hover:text-red-700 text-sm font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={social.platform}
                    onChange={(e) => updateSocial(idx, 'platform', e.target.value)}
                    placeholder="Platform name (e.g., GitHub)"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={social.url}
                    onChange={(e) => updateSocial(idx, 'url', e.target.value)}
                    placeholder="URL"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Export Button *
        <div className="pb-8">
          <button
            onClick={onExport}
            disabled={isExporting}
            className={`w-full px-6 py-4 rounded-lg font-bold text-lg text-white transition-all ${
              isExporting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg'
            }`}
          >
            {isExporting ? 'Exporting...' : '📦 Export Portfolio'}
          </button>
        </div>
      </div>
    </div>
  );
};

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
  template,
  theme,
  onDataChange,
  onTemplateChange,
  onThemeChange,
  onExport,
  isExporting
}) => {
  const [skillInput, setSkillInput] = useState('');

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
    <div className="h-full overflow-auto bg-white">
      <div className="max-w-2xl mx-auto p-6 space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Portfolio Builder</h1>
          <p className="text-gray-600">Create your professional portfolio in minutes</p>
        </div>

        {/* Template & Theme *
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Template
            </label>
            <select
              value={template}
              onChange={(e) => onTemplateChange(e.target.value as Template)}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value="minimal">Minimal</option>
              <option value="modern">Modern</option>
              <option value="creative">Creative</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Theme
            </label>
            <select
              value={theme}
              onChange={(e) => onThemeChange(e.target.value as Theme)}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        </div>

        {/* Bio Section *
        <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
          <h2 className="text-xl font-bold text-gray-900">Bio</h2>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              value={data.bio.name}
              onChange={(e) => updateBio('name', e.target.value)}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Role
            </label>
            <input
              type="text"
              value={data.bio.role}
              onChange={(e) => updateBio('role', e.target.value)}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="e.g., Full-Stack Developer"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              About
            </label>
            <textarea
              value={data.bio.about}
              onChange={(e) => updateBio('about', e.target.value)}
              rows={4}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
              placeholder="Tell us about yourself..."
            />
          </div>
        </div>
        {/* Skills Section *
        <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
          <h2 className="text-xl font-bold text-gray-900">Skills</h2>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addSkill()}
              placeholder="Add a skill"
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
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium"
              >
                <span>{skill}</span>
                <button
                  onClick={() => removeSkill(idx)}
                  className="text-blue-600 hover:text-blue-800 font-bold text-lg"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Section *
        <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Projects</h2>
            <button
              onClick={addProject}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
            >
              + Add Project
            </button>
          </div>

          {data.projects.map((project) => (
            <div key={project.id} className="p-5 bg-white rounded-lg border-2 border-gray-200 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-gray-900">Project</h3>
                <button
                  onClick={() => removeProject(project.id)}
                  className="text-red-600 hover:text-red-700 text-sm font-semibold"
                >
                  Remove
                </button>
              </div>

              <input
                type="text"
                value={project.title}
                onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                placeholder="Project title"
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />

              <textarea
                value={project.description}
                onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                placeholder="Project description"
                rows={3}
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />

              <input
                type="text"
                value={project.link || ''}
                onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                placeholder="Project link (optional)"
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          ))}
        </div>

        {/* Social Links Section *
        <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Social Links</h2>
            <button
              onClick={addSocial}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
            >
              + Add Link
            </button>
          </div>

          {data.socials.map((social, idx) => (
            <div key={idx} className="p-5 bg-white rounded-lg border-2 border-gray-200 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-gray-900">Link</h3>
                <button
                  onClick={() => removeSocial(idx)}
                  className="text-red-600 hover:text-red-700 text-sm font-semibold"
                >
                  Remove
                </button>
              </div>

              <input
                type="text"
                value={social.platform}
                onChange={(e) => updateSocial(idx, 'platform', e.target.value)}
                placeholder="Platform name (e.g., GitHub)"
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />

              <input
                type="text"
                value={social.url}
                onChange={(e) => updateSocial(idx, 'url', e.target.value)}
                placeholder="URL"
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          ))}
        </div>

        {/* Export Button *
        <div className="pt-4 pb-8">
          <button
            onClick={onExport}
            disabled={isExporting}
            className={`w-full px-6 py-4 rounded-xl font-bold text-lg text-white transition-all ${
              isExporting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg'
            }`}
          >
            {isExporting ? 'Exporting...' : '📦 Export Portfolio'}
          </button>
        </div>
      </div>
    </div>
  );
};*/