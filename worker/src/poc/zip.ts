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

export async function generateZipResponse(
  data: PortfolioData,
  template: string,
  theme: string
): Promise<Response> {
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

  const sanitizedName = (data.bio?.name || 'portfolio').replace(/\s+/g, '-').toLowerCase();

  return new Response(uint8Array, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename=portfolio-${sanitizedName}.zip`,
    },
  });
}

function getTemplateComponent(template: string): string {
  switch (template) {
    case 'minimal':
      return `export const MinimalTemplate = () => null;`;
    case 'modern':
      return `export const ModernTemplate = () => null;`;
    case 'creative':
      return `export const CreativeTemplate = () => null;`;
    default:
      return `export const MinimalTemplate = () => null;`;
  }
}

function generateReadme(data: PortfolioData, template: string): string {
  return `# ${data.bio.name}\n\n## ${data.bio.role}\n\n${data.bio.about}`;
}

function getPackageJson(): string {
  return JSON.stringify({ name: 'portfolio', private: true, version: '1.0.0', type: 'module' }, null, 2);
}

function getTsConfig(): string {
  return JSON.stringify({ compilerOptions: { target: 'ES2020' } }, null, 2);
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
