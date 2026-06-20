
"use client"

import { HouseIcon, Folder, SettingsIcon } from "lucide-react";
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs";
import Link from "next/link";
import { usePathname } from "next/navigation"; 
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

export default function Particle() {
  const pathname = usePathname(); 

  const getActiveTab = () => {
    if (pathname === "/") return "tab-1";
    if (pathname.startsWith("/projects")) return "tab-2";
    if (pathname.startsWith("/settings")) return "tab-3";
    return "tab-1"; 
  };

  return (
    <div className="flex items-center justify-center w-full bg-background pt-4">
      <Tabs className="items-center" value={getActiveTab()}>
        <TabsList className='shadow-md'>
          <TooltipProvider delayDuration={100}> 
            
            {/* HOME TAB */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/">
                  <TabsTab aria-label="Overview" value="tab-1" className="p-4">
                    <HouseIcon aria-hidden="true" />
                  </TabsTab>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="top" className="bg-slate-900 text-white border-none text-[10px] font-bold uppercase tracking-widest">
                <p>Home</p>
              </TooltipContent>
            </Tooltip>

            {/* PROJECTS TAB (Stays active on details pages now!) */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/projects">
                  <TabsTab aria-label="Projects" value="tab-2" className="p-4">
                    <Folder aria-hidden="true" />
                  </TabsTab>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="top" className="bg-slate-900 text-white border-none text-[10px] font-bold uppercase tracking-widest">
                <p>Projects</p>
              </TooltipContent>
            </Tooltip>

            

          </TooltipProvider>
        </TabsList>
      </Tabs>
    </div>
  );
}