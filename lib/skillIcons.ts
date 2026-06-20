export const skillIconMap: Record<string, string> = {
  React: 'https://icon.icepanel.io/Technology/svg/React.svg',
  TypeScript: 'https://icon.icepanel.io/Technology/svg/TypeScript.svg',
  'Tailwind CSS': 'https://icon.icepanel.io/Technology/svg/Tailwind-CSS.svg',
  JavaScript: 'https://icon.icepanel.io/Technology/svg/JavaScript.svg',
  HTML: 'https://icon.icepanel.io/Technology/svg/HTML5.svg',
  CSS: 'https://icon.icepanel.io/Technology/svg/CSS3.svg',
  'Next.js': 'https://icon.icepanel.io/Technology/svg/Next.js.svg',
  'Node.js': 'https://icon.icepanel.io/Technology/svg/Node.js.svg',
  Git: 'https://icon.icepanel.io/Technology/svg/Git.svg',
  GitHub: 'https://icon.icepanel.io/Technology/svg/GitHub.svg',
  Gemini: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/google-gemini.svg',
  NeonDB: 'https://devicons.io/devicons/icons/neon-icon.svg'
};

export function getSkillIcon(skillName: string) {
  return (
    skillIconMap[skillName] ||
    // Fallback: try to construct a reasonable filename by replacing spaces with '-' and removing dots
    `https://icon.icepanel.io/Technology/svg/${skillName.replace(/\./g, '').replace(/\s+/g, '-')}.svg`
  );
}
