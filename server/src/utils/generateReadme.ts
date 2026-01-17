export function generateReadme(p: any) {
  return `# ${p.bio.name}'s Portfolio

## Role
${p.bio.role}

## About
${p.bio.summary}

## Skills
${p.skills.join(", ")}

Generated with Portfolio Generator.
`;
}
