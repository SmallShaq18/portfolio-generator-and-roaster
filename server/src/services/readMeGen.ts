// backend/src/services/readmeGenerator.ts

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
}

export function generateReadme(data: PortfolioData, template: string): string {
  const { bio, skills, projects } = data;
  const templateName = template.charAt(0).toUpperCase() + template.slice(1);

  return `# ${bio.name}

## ${bio.role}

${bio.about}

---

## 🚀 Skills

${skills.map((skill) => `- ${skill}`).join('\n')}

## 💼 Featured Projects

${projects
  .map((project) => {
    let projectSection = `### ${project.title}\n\n${project.description}`;
    if (project.link) {
      projectSection += `\n\n🔗 [View Project](${project.link})`;
    }
    return projectSection;
  })
  .join('\n\n')}

---

## 🎨 About This Portfolio

This portfolio was generated using **Portfolio Generator** with the **${templateName}** template.

## 🛠️ Setup Instructions

This is a static React application built with:
- **Vite** - Lightning-fast build tool
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling

### Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

Your portfolio will be available at \`http://localhost:3000\`

3. Build for production:
\`\`\`bash
npm run build
\`\`\`

The optimized build will be in the \`dist/\` folder.

4. Preview the production build:
\`\`\`bash
npm run preview
\`\`\`

## 📝 Customization

To update your portfolio content, edit the \`src/data.ts\` file:

\`\`\`typescript
export const portfolioData: PortfolioData = {
  bio: {
    name: 'Your Name',
    role: 'Your Role',
    about: 'Your bio...'
  },
  skills: [...],
  projects: [...],
  socials: [...]
};

export const theme: Theme = 'light' | 'dark';
\`\`\`

## 🚀 Deployment

Deploy your portfolio to any static hosting service:

### Vercel (Recommended)
\`\`\`bash
npm run build
npx vercel --prod
\`\`\`

### Netlify
\`\`\`bash
npm run build
netlify deploy --prod --dir=dist
\`\`\`

### GitHub Pages
1. Build the project: \`npm run build\`
2. Push the \`dist\` folder to \`gh-pages\` branch

### Other Platforms
- **AWS S3 + CloudFront**
- **Google Firebase Hosting**
- **Render**
- **Cloudflare Pages**

Simply build the project and upload the \`dist\` folder.

## 📄 License

This portfolio is open source and available under the MIT License.

---

Built with ❤️ using Portfolio Generator
`;
}