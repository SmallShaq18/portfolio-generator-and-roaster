// backend/src/services/zipGenerator.ts

import JSZip from 'jszip';
import { getTemplateComponent } from './templateService.js';
import { generateReadme } from './readMeGen.js';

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

export async function generateZip(
  data: PortfolioData,
  template: string,
  theme: string
): Promise<Buffer> {
  const zip = new JSZip();

  // Create project structure
  const projectFolder = zip.folder('portfolio')!;
  const srcFolder = projectFolder.folder('src')!;

  // Add package.json
  projectFolder.file('package.json', getPackageJson());

  // Add tsconfig.json
  projectFolder.file('tsconfig.json', getTsConfig());

  // Add vite.config.ts
  projectFolder.file('vite.config.ts', getViteConfig());

  // Add tailwind.config.js
  projectFolder.file('tailwind.config.js', getTailwindConfig());
  
  // Add postcss.config.js
  projectFolder.file('postcss.config.js', getPostCssConfig());


  // Add index.html
  projectFolder.file('index.html', getIndexHtml());

  // Add index.css
  srcFolder.file('index.css', getIndexCss());

  // Add main.tsx
  srcFolder.file('main.tsx', getMainTsx());

  // Add App.tsx - this uses the selected template
  srcFolder.file('App.tsx', getAppTsx(template));

  // Add data.ts with portfolio data AND theme
  srcFolder.file('data.ts', generateDataFile(data, theme));

  // Add types.ts
  srcFolder.file('types.ts', getTypesFile());

  // Add the EXACT MATCHING template component
  const templateFileName = `${template.charAt(0).toUpperCase() + template.slice(1)}Template.tsx`;
  srcFolder.file(templateFileName, getTemplateComponent(template));

  // Add README
  projectFolder.file('README.md', generateReadme(data, template));

  // Add .gitignore
  projectFolder.file('.gitignore', getGitignore());

  // Generate ZIP buffer
  const buffer = await zip.generateAsync({ 
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 }
  });
  
  return buffer;
}

function getPackageJson(): string {
  return JSON.stringify(
    {
      name: 'portfolio',
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'tsc && vite build',
        preview: 'vite preview',
      },
      dependencies: {
        react: '^18.2.0',
        'react-dom': '^18.2.0',
      },
      devDependencies: {
        '@types/react': '^18.2.43',
        '@types/react-dom': '^18.2.17',
        '@vitejs/plugin-react': '^4.2.1',
        autoprefixer: '^10.4.16',
        postcss: '^8.4.32',
        tailwindcss: '^3.4.0',
        typescript: '^5.3.3',
        vite: '^5.0.8',
      },
    },
    null,
    2
  );
}

function getTsConfig(): string {
  return JSON.stringify(
    {
      compilerOptions: {
        target: 'ES2020',
        useDefineForClassFields: true,
        lib: ['ES2020', 'DOM', 'DOM.Iterable'],
        module: 'ESNext',
        skipLibCheck: true,
        moduleResolution: 'bundler',
        allowImportingTsExtensions: true,
        resolveJsonModule: true,
        isolatedModules: true,
        noEmit: true,
        jsx: 'react-jsx',
        strict: true,
        noUnusedLocals: true,
        noUnusedParameters: true,
        noFallthroughCasesInSwitch: true,
      },
      include: ['src'],
    },
    null,
    2
  );
}

function getViteConfig(): string {
  return `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
});`;
}

function getTailwindConfig(): string {
  return `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`;
}

function getPostCssConfig(): string {
  return `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`;
}

function getIndexHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Portfolio</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;
}

function getIndexCss(): string {
  return `@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}`;
}

function getMainTsx(): string {
  return `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`;
}

function getAppTsx(template: string): string {
  const templateName = template.charAt(0).toUpperCase() + template.slice(1);
  return `import React from 'react';
import { ${templateName}Template } from './${templateName}Template';
import { portfolioData, theme } from './data';

function App() {
  return <${templateName}Template data={portfolioData} theme={theme} />;
}

export default App;`;
}

function generateDataFile(data: PortfolioData, theme: string): string {
  return `import { PortfolioData, Theme } from './types';

export const portfolioData: PortfolioData = ${JSON.stringify(data, null, 2)};

export const theme: Theme = '${theme}';`;
}

function getTypesFile(): string {
  return `export interface Bio {
  name: string;
  role: string;
  about: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface PortfolioData {
  bio: Bio;
  skills: string[];
  projects: Project[];
  socials: SocialLink[];
}

export type Theme = 'light' | 'dark';`;
}

function getGitignore(): string {
  return `# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Dependencies
node_modules/

# Production
dist
dist-ssr
*.local

# Editor
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj*
*.sln
*.sw?

# Environment
.env
.env.local
.env.production`;
} 