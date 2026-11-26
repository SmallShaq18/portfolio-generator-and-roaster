import { describe, it, expect } from 'vitest';
import JSZip from 'jszip';
import app from '../index';

describe('Export Parity & Validation Tests', () => {
  const sampleData = {
    bio: { name: 'Test User', role: 'Developer', about: 'Testing export parity.' },
    skills: ['React', 'TypeScript'],
    projects: [{ id: '1', title: 'Test Project', description: 'Desc' }],
    socials: [{ platform: 'GitHub', url: 'https://github.com' }]
  };

  it('validates missing required fields with 400', async () => {
    const res = await app.request('/api/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ template: 'minimal', theme: 'light' }),
    });

    expect(res.status).toBe(400);
    const json = await res.json() as any;
    expect(json.error).toContain('Missing required fields');
  });

  it('validates invalid template with 400', async () => {
    const res = await app.request('/api/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: sampleData, template: 'invalid-template', theme: 'light' }),
    });

    expect(res.status).toBe(400);
    const json = await res.json() as any;
    expect(json.error).toBe('Invalid template');
  });

  it('validates invalid theme with 400', async () => {
    const res = await app.request('/api/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: sampleData, template: 'minimal', theme: 'neon' }),
    });

    expect(res.status).toBe(400);
    const json = await res.json() as any;
    expect(json.error).toBe('Invalid theme');
  });

  it('generates valid ZIP archive with correct file list and contents for all fixtures (minimal, modern, creative)', async () => {
    const fixtures = [
      { name: 'small', template: 'minimal', theme: 'light' },
      { name: 'typical', template: 'modern', theme: 'dark' },
      { name: 'worst-case', template: 'creative', theme: 'dark' },
    ];

    for (const fixture of fixtures) {
      const res = await app.request('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: sampleData, template: fixture.template, theme: fixture.theme }),
      });

      expect(res.status).toBe(200);
      expect(res.headers.get('Content-Type')).toBe('application/zip');
      expect(res.headers.get('Content-Disposition')).toContain(`portfolio-${fixture.template}.zip`);

      const arrayBuffer = await res.arrayBuffer();
      const zip = await JSZip.loadAsync(arrayBuffer);

      const expectedFiles = [
        'portfolio/package.json',
        'portfolio/tsconfig.json',
        'portfolio/vite.config.ts',
        'portfolio/tailwind.config.js',
        'portfolio/postcss.config.js',
        'portfolio/index.html',
        'portfolio/src/index.css',
        'portfolio/src/main.tsx',
        'portfolio/src/App.tsx',
        'portfolio/src/data.ts',
        'portfolio/src/types.ts',
        `portfolio/src/${fixture.template.charAt(0).toUpperCase() + fixture.template.slice(1)}Template.tsx`,
        'portfolio/README.md',
        'portfolio/.gitignore',
      ];

      for (const filePath of expectedFiles) {
        const file = zip.file(filePath);
        expect(file).toBeDefined();
        if (file) {
          const content = await file.async('text');
          const normalized = content.replace(/\r\n/g, '\n');
          expect(normalized).not.toContain('google-analytics');
          expect(normalized).not.toContain('tracking-pixel');
          expect(normalized).not.toContain('untrusted-cdn');
        }
      }
    }
  });
});
