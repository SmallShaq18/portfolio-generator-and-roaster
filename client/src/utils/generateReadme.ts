import type { PortfolioData } from "../types/portfolio";

export function generateReadme(data: PortfolioData) {
  return `
# ${data.bio.name}

${data.bio.name}

## About
${data.bio.about}

## Skills
${data.skills.map((s) => `- ${s}`).join("\n")}

## Projects
${data.projects
  .map(
    (p) => `
### ${p.title}
${p.description}
${p.link ? `[Live](${p.link})` : ""}
`
  )
  .join("\n")}

## Socials
${data.socials.map((s) => `- ${s.platform}: ${s.url}`).join("\n")}
`;
}
