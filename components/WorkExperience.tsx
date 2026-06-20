import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

const SKILL_ICONS: Record<string, string> = {
  "JavaScript": "https://icon.icepanel.io/Technology/svg/JavaScript.svg",
  "TypeScript": "https://icon.icepanel.io/Technology/svg/TypeScript.svg",
  "React.js": "https://icon.icepanel.io/Technology/svg/React.svg",
  "Next.js": "https://icon.icepanel.io/Technology/svg/Next.js.svg",
  "Git": "https://icon.icepanel.io/Technology/svg/Git.svg",
  "GitHub": "https://icon.icepanel.io/Technology/svg/GitHub.svg",
  "MongoDB": "https://icon.icepanel.io/Technology/svg/MongoDB.svg",
  "Express.js": "https://icon.icepanel.io/Technology/svg/Express.svg",
  "Node.js": "https://icon.icepanel.io/Technology/svg/Node.js.svg",
  "PostgreSQL": "https://icon.icepanel.io/Technology/svg/PostgresSQL.svg",
  "SonarQube": "https://icon.icepanel.io/Technology/svg/SonarQube.svg",
};

const EXPERIENCES = [
  {
    company: "Digitano",
    role: "Frontend Developer",
    type: "Internship",
    duration: "Jan 2026 — Mar 2026",
    points: ["Made web designs.", "Implemented responsive layouts."],
    skills: ["JavaScript", "TypeScript", "React.js", "Next.js", "Git", "GitHub"],
    icon: "https://media.licdn.com/dms/image/v2/D4D0BAQFAmo8xZDNvXg/company-logo_200_200/B4DZzl0IXYIoAI-/0/1773382174645/digitano_logo?e=1781136000&v=beta&t=N0Nhau9xSwBIcdcES76yuLSsRxQmgpxx9-beUEnFbuU" 
  },
  {
    company: "10Pearls",
    role: "MERN Stack Developer",
    type: "Internship",
    duration: "Sep 2025 — Nov 2025",
    points: ["Built a Notes App.", "Collaborated with senior mentors."],
    skills: ["React.js" , "Node.js" , "Express.js" , "PostgreSQL" , "Git" , "GitHub" , "SonarQube"],
    icon: "https://media.licdn.com/dms/image/v2/C560BAQHnbvmW4GCNAg/company-logo_200_200/company-logo_200_200/0/1630596526366/10pearls_logo?e=1781136000&v=beta&t=vonjzLyeKq3XONHXUsC_zVfXjA3Lj3cDuP5AvX3H_Zo"
  }
];

export function IconExperienceList() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-24">
      <div className="mb-16">
        <h2 className="text-4xl font-bold tracking-tight text-slate-900">Work Experience</h2>
        <p className="mt-4 text-slate-500 max-w-2xl leading-relaxed font-light text-lg">
          The teams and roles where I built production interfaces, shipped features, and improved user experiences.
        </p>
      </div>

      <div className="space-y-12 relative">
        {/* The Timeline Rail */}
        <div className="absolute left-[19px] top-4 bottom-4 w-[1px] bg-slate-100 hidden md:block" />

        {EXPERIENCES.map((exp) => (
          <div key={exp.company} className="relative flex flex-col md:flex-row gap-6 md:gap-12">
            
            {/* Left: Indicator & Company Icon */}
            <div className="relative z-10 flex md:flex-col items-center gap-4">
              <div className="size-10 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm text-xl">
                
                <Image

                  width={40}
                  height={40}
                  src={exp.icon}
                  alt={exp.company}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Right: Content */}
            <div className="flex-1 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{exp.company}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-semibold text-slate-800">{exp.role}</span>
                    <span className="text-slate-300 text-xs">•</span>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{exp.type}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100 self-start md:self-center">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-3 list-disc list-inside text-slate-500 font-light leading-relaxed">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              {/* Tweak: Skills as Icons instead of Tags */}
              <div className="pt-4 flex flex-wrap gap-4">
                {exp.skills.map(skill => (
                  <div key={skill} className="group relative">
                    {/* Tooltip on hover */}
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <div className="size-8 p-1.5  rounded-lg hover:border-[#00B9E8]/30 hover:bg-white transition-all">
                            <Image
                              width={32}
                              height={32} 
                              src={SKILL_ICONS[skill] || "/icons/placeholder.svg"} 
                              alt={skill}
                              className="w-full h-full object-contain cursor-pointer transition-all"
                            />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{skill}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}