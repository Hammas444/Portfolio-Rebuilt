
import * as React from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { cn } from "@/lib/utils"; 
import { GitHubDark } from "developer-icons";
import { Button } from "./ui/button";

export interface Stat {
  icon: React.ReactNode;
  label: string;
}

export interface AnimatedHikeCardProps {
  slug: string;
  title: string;
  category: string;
  ProjectPreviewImage: string[]; 
  ProjectDetailsImages: string[];
  status?: boolean;
  LiveLink?: string;
  GithubLink?: string;
  stats: Stat[];
  description: string;
  detailDescription?: string;
  className?: string;
  skills: string[];
}

export const AnimatedHikeCard = React.forwardRef<
  HTMLDivElement,
  AnimatedHikeCardProps
>(({ slug, title, ProjectPreviewImage, ProjectDetailsImages, detailDescription, status, category, LiveLink, GithubLink, stats, description, className }, ref) => {
  const href = `/projects/${slug}`;
  
  // Grab the very first image from the preview array safely
  const singlePreviewImage = ProjectPreviewImage?.[0];

  return (
    <div
      ref={ref as any}
      className={cn(
        "group relative block w-full max-w-sm rounded-2xl border bg-card p-6 text-card-foreground shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg lg:max-w-md",
        className
      )}
      aria-label={`Project card for ${title}`}
    >
      <div className="flex flex-col">
        {/* Card Header: Title and Category Badge */}
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tighter text-slate-900">{title}</h2>
          <div className="inline-flex shrink-0 items-center gap-2 rounded-[5px] bg-[#7C00FE] text-white px-3 py-1 text-xs font-medium">
            {category}
          </div> 
        </div>

        {/*  Media Section: Fluid, Non-Cropping Preview Wrapper */}
<div className="relative mb-6 w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50/30 flex items-center justify-center">
  {singlePreviewImage ? (
    <img
      src={singlePreviewImage}
      alt={`${title} dynamic preview frame`}
      className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.02]"
    />
  ) : (
    <div className="p-8 text-xs text-slate-300 uppercase tracking-widest font-bold">
      No Preview Available
    </div>
  )}
</div>

        {/* Stats Section */}
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center space-x-1.5">
              {stat.icon}
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground min-h-[40px]">
          {description}
        </p>

        {/* Footer Actions */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <Link href={href}>
            <Button variant="outline" size="lg" className="bg-black  text-white hover:bg-white hover:text-black cursor-pointer transition-colors duration-200">
              <span>Project Details</span>
              <ArrowRight size={16} className="ml-1 transition-transform hover:translate-x-1" />
            </Button>
          </Link>

          <div className="flex items-center gap-3">
            {LiveLink && (
              <Link href={LiveLink} target="_blank" rel="noopener noreferrer">
                <Globe size={24} className="text-muted-foreground cursor-pointer hover:text-blue-500 transition-colors duration-200" />
              </Link>
            )}

            {GithubLink && (
              <Link href={GithubLink} target="_blank" rel="noopener noreferrer">
                <GitHubDark size={24} className="text-muted-foreground cursor-pointer hover:text-slate-900 transition-colors duration-200" />
              </Link>
            )}
          </div>
        </div>

      </div>
    </div>
  );
});

AnimatedHikeCard.displayName = "AnimatedHikeCard";