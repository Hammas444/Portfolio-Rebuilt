"use client";

import React from 'react';
import { LinkedIn, GitHubDark, Instagram, Gmail , Upwork } from 'developer-icons';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function IconMinimalContact() {
  const links = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-hammas-sheikh-32a0512a8/", icon: <LinkedIn size={25} /> },
    { name: "GitHub", url: "https://github.com/Hammas444", icon: <GitHubDark size={25} /> },
    { name: "Instagram", url: "https://www.instagram.com/hammas.strong/", icon: <Instagram size={25} /> },
    { name: "Email", url: "mailto:hammassheikh17@gmail.com", icon: <Gmail size={25} /> },
    { name: "Upwork", url: "https://www.upwork.com/freelancers/~01812309357a339d7d", icon: <Upwork size={25} /> },
  ];

  return (
    <section className="max-w-4xl mx-auto px-6 py-32 border-t border-slate-100">
      <TooltipProvider delayDuration={100}> {/* Provider wraps the set */}
        <div className="flex flex-col gap-12">
          {/* Header Title */}
          <div className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-[#00B9E8]">Contact</h2>
            <p className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900">
              I'm always open to discussing <br /> new projects and opportunities.
            </p>
          </div>

          {/* Icon Links */}
          <div className="flex items-center gap-x-8">
            {links.map((link, i) => (
              <React.Fragment key={link.name}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={link.url}
                      aria-label={link.name}
                      className="text-slate-400 hover:text-[#00B9E8] transition-all duration-300 relative group"
                    >
                      {/* The Icon */}
                      <div className="group-hover:-translate-y-1 transition-transform duration-300">
                        {link.icon}
                      </div>

                      {/* Animated underline */}
                      <span className="absolute -bottom-2 left-0 w-0 h-[1.5px] bg-[#00B9E8] transition-all group-hover:w-full" />
                    </a>
                  </TooltipTrigger>
                  
                  {/* Tooltip Content */}
                  <TooltipContent side="top" className="bg-slate-900 text-white border-none text-[10px] font-bold uppercase tracking-widest">
                    <p>{link.name}</p>
                  </TooltipContent>
                </Tooltip>

                {/* Vertical Separator */}
                {i !== links.length - 1 && (
                  <span className="w-[1px] h-5 bg-slate-100" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </TooltipProvider>
    </section>
  );
}