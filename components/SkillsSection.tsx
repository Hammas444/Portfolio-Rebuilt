
'use client';

import React from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const sampleApps = [
  { id: 'html', name: 'HTML', icon: 'https://icon.icepanel.io/Technology/svg/HTML5.svg' },
  { id: 'css', name: 'CSS', icon: 'https://icon.icepanel.io/Technology/svg/CSS3.svg' },
  { id: 'javascript', name: 'JavaScript', icon: 'https://icon.icepanel.io/Technology/svg/JavaScript.svg' },
  { id: 'typescript', name: 'TypeScript', icon: 'https://icon.icepanel.io/Technology/svg/TypeScript.svg' },
  { id: 'react', name: 'React', icon: 'https://icon.icepanel.io/Technology/svg/React.svg' },
  { id: 'Tailwind CSS', name: 'Tailwind CSS', icon: 'https://icon.icepanel.io/Technology/svg/Tailwind-CSS.svg' },
  { id: 'Next.js', name: 'Next.js', icon: 'https://icon.icepanel.io/Technology/svg/Next.js.svg' },
  { id: 'Node.js', name: 'Node.js', icon: 'https://icon.icepanel.io/Technology/svg/Node.js.svg' },
  { id: 'Express', name: 'Express', icon: 'https://icon.icepanel.io/Technology/svg/Express.svg' },
  { id: 'MongoDB', name: 'MongoDB', icon: 'https://icon.icepanel.io/Technology/svg/MongoDB.svg' },
  { id: 'PostgreSQL', name: 'PostgreSQL', icon: 'https://icon.icepanel.io/Technology/svg/PostgresSQL.svg' },
  { id: 'MySQL', name: 'MySQL', icon: 'https://icon.icepanel.io/Technology/svg/MySQL.svg' },
  { id: 'Git', name: 'Git', icon: 'https://icon.icepanel.io/Technology/svg/Git.svg' },
  { id: 'GitHub', name: 'GitHub', icon: 'https://icon.icepanel.io/Technology/svg/GitHub.svg' }
  
];

const ToolkitDemo: React.FC = () => {
  return (
    <TooltipProvider delayDuration={150}>
      <section className="mx-auto w-full max-w-4xl px-6 py-24 border-t border-slate-50">
      {/* Title Header Section */}
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">
            Toolkit.
          </h2>
          <p className="mt-4 text-slate-500 max-w-2xl leading-relaxed font-light text-lg">
            The core technologies I use to build responsive interfaces and polished user experiences.
          </p>
        </div>
      </div>

      {/*  Using Flexbox with wrap instead of Grid so icons naturally touch each other */}
<div className="flex flex-wrap items-center justify-start gap-x-2 gap-y-4 w-full mt-6">
  {sampleApps.map((app) => (
    <Tooltip key={app.id}>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="flex items-center justify-center transition-all duration-300 group relative cursor-default border-0 bg-transparent p-0"
          aria-label={app.name}
        >
          {/* The Icon Frame */}
          <div className="h-10 w-10 md:h-12 md:w-12 flex items-center justify-center">
            <img
              src={app.icon}
              alt={`${app.name} icon branding`}
              className="h-full w-full object-contain transition-all duration-300"
            />
          </div>
        </button>
      </TooltipTrigger>
      <TooltipContent side="top">
        {app.name}
      </TooltipContent>
    </Tooltip>
  ))}
</div>
      </section>
    </TooltipProvider>
  );
};

export default ToolkitDemo;