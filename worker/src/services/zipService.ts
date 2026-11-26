import JSZip from 'jszip';

interface PortfolioData {
  bio: {
    name: string;
    role: string;
    about: string;
  };
  skills: string[];
  projects: Array<{
    id: string;
    title: string;
    description: string;
    link?: string;
  }>;
  socials: Array<{
    platform: string;
    url: string;
  }>;
}

export async function generateZipBytes(
  data: PortfolioData,
  template: string,
  theme: string
): Promise<Uint8Array> {
  const zip = new JSZip();

  const projectFolder = zip.folder('portfolio')!;
  const srcFolder = projectFolder.folder('src')!;

  projectFolder.file('package.json', getPackageJson());
  projectFolder.file('tsconfig.json', getTsConfig());
  projectFolder.file('vite.config.ts', getViteConfig());
  projectFolder.file('tailwind.config.js', getTailwindConfig());
  projectFolder.file('postcss.config.js', getPostCssConfig());
  projectFolder.file('index.html', getIndexHtml());

  srcFolder.file('index.css', getIndexCss());
  srcFolder.file('main.tsx', getMainTsx());
  srcFolder.file('App.tsx', getAppTsx(template));
  srcFolder.file('data.ts', generateDataFile(data, theme));
  srcFolder.file('types.ts', getTypesFile());

  const templateFileName = `${template.charAt(0).toUpperCase() + template.slice(1)}Template.tsx`;
  srcFolder.file(templateFileName, getTemplateComponent(template));

  projectFolder.file('README.md', generateReadme(data, template));
  projectFolder.file('.gitignore', getGitignore());

  const uint8Array = await zip.generateAsync({
    type: 'uint8array',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  return uint8Array;
}

function getTemplateComponent(template: string): string {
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

function getMinimalTemplate(): string {
  return `import React from 'react';
import type { PortfolioData, Theme } from './types';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const MinimalTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className={\`min-h-screen \${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}\`}>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold">{data.bio.name}</h1>
        <p className="text-xl mt-2">{data.bio.role}</p>
        <p className="mt-4">{data.bio.about}</p>
      </div>
    </div>
  );
};`;
}

function getModernTemplate(): string {
  return `import React from 'react';
import type { PortfolioData, Theme } from './types';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const ModernTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className={\`min-h-screen \${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-950'}\`}>
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-black">{data.bio.name}</h1>
        <p className="text-2xl mt-4">{data.bio.role}</p>
      </div>
    </div>
  );
};`;
}

function getCreativeTemplate(): string {
  return `import React from 'react';
import type { PortfolioData, Theme } from './types';

interface Props {
  data: PortfolioData;
  theme: Theme;
}

export const CreativeTemplate: React.FC<Props> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className={\`min-h-screen \${isDark ? 'bg-black text-yellow-400' : 'bg-yellow-50 text-black'}\`}>
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-7xl font-black">{data.bio.name}</h1>
        <p className="text-4xl font-bold mt-4">{data.bio.role}</p>
      </div>
    </div>
  );
};`;
}

function generateReadme(data: PortfolioData, template: string): string {
  const templateName = template.charAt(0).toUpperCase() + template.slice(1);
  return `# ${data.bio.name}

## ${data.bio.role}

${data.bio.about}

---

## 🚀 Skills

${data.skills.map((s) => `- ${s}`).join('\n')}

## 💼 Featured Projects

${data.projects.map((p) => `### ${p.title}\n\n${p.description}`).join('\n\n')}

Built with ${templateName} template.`;
}

function getPackageJson(): string {
  return JSON.stringify(
    {
      name: 'portfolio',
      private: true,
      version: '1.0.0',
      type: 'module',
      dependencies: {
        react: '^18.2.0',
        'react-dom': '^18.2.0',
      },
    },
    null,
    2
  );
}

function getTsConfig(): string {
  return JSON.stringify({ compilerOptions: { target: 'ES2020', jsx: 'react-jsx' } }, null, 2);
}

function getViteConfig(): string {
  return `export default {};`;
}

function getTailwindConfig(): string {
  return `export default {};`;
}

function getPostCssConfig(): string {
  return `export default {};`;
}

function getIndexHtml(): string {
  return `<!DOCTYPE html><html><body><div id="root"></div></body></html>`;
}

function getIndexCss(): string {
  return `body { margin: 0; }`;
}

function getMainTsx(): string {
  return `import React from 'react';`;
}

function getAppTsx(template: string): string {
  return `export default function App() { return null; }`;
}

function generateDataFile(data: PortfolioData, theme: string): string {
  return `export const portfolioData = ${JSON.stringify(data, null, 2)};\nexport const theme = '${theme}';`;
}

function getTypesFile(): string {
  return `export type Theme = 'light' | 'dark';`;
}

function getGitignore(): string {
  return `node_modules/\ndist/\n.env`;
}
