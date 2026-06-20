// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { ArrowLeft } from "lucide-react";
// import { projects } from "@/data/projects";
// import { getSkillIcon } from "@/lib/skillIcons";
// import Image from "next/image";

// type ProjectPageProps = {
//   params: Promise<{
//     slug: string;
//     skills: string[];
//   }>;
// };

// export default async function ProjectPage({ params }: ProjectPageProps) {
//   const { slug, skills } = await params;
//   const project = projects.find((item) => item.slug === slug);

//   if (!project) {
//     notFound();
//   }

//   return (
//     <main className="min-h-screen bg-white px-6 py-16 text-slate-900">
//       <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
//         <Link
//           href="/projects"
//           className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to projects
//         </Link>

//         <header className="max-w-3xl">
          
//           <h1 className="mt-4 text-4xl font-bold tracking-tighter sm:text-5xl">
//             {project.title}
//           </h1>
          
          


//         </header>

//         <section className="grid gap-6 md:grid-cols-2 ">
//           {project.ProjectDetailsImages.map((image, index) => (
//             <div
//               key={image}
//               className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm"
//             >
//               <Image
//                 width={8}
//                 height={8}
//                 src={image}
//                 alt={`${project.title} preview ${index + 1}`}
//                 className="h-full w-full object-cover"
//                 unoptimized
//               />
//             </div>
//           ))}
//         </section>

        

//        <div className="max-w-3xl">
//         <h2 className="text-2xl font-bold tracking-tight">Project overview</h2>
//         <p className="mt-4 text-base leading-7 text-slate-600">
//           {project.detailDescription}
//         </p>
//       </div>

//       <div className="max-w-3xl">
//         <h2 className="text-2xl font-bold tracking-tight">Technologies used</h2>
//         <div className="mt-4 flex flex-wrap items-center gap-4">
//           {project.skills.map((tech) => {
//             const src = getSkillIcon(tech);
//             return (
//               <div key={tech} className="flex items-center gap-3">
//                 <Image
//                   width={8}
//                   height={8}
//                   src={src}
//                   alt={tech}
//                   className="h-8 w-8 rounded-sm object-contain"
//                 />
//               </div>
//             );
//           })}
//         </div>

//       </div>

//       </div>
//     </main>
//   );
// }



// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { ArrowLeft, Globe } from "lucide-react";
// import { projects } from "@/data/projects";
// import { getSkillIcon } from "@/lib/skillIcons";
// import Image from "next/image";
// import { cn } from "@/lib/utils";
// import { GitHubDark } from "developer-icons";

// type ProjectPageProps = {
//   params: Promise<{
//     slug: string;
//     skills: string[];
//   }>;
// };

// export default async function ProjectPage({ params }: ProjectPageProps) {
//   const { slug } = await params;
//   const project = projects.find((item) => item.slug === slug);

//   if (!project) {
//     notFound();
//   }

//   const imageCount = project.ProjectDetailsImages?.length || 0;

//   return (
//     <main className="min-h-screen bg-white px-6 py-16 text-slate-900">
//       <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        
//         {/* Top Header Row with Actions */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
//           <Link
//             href="/projects"
//             className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to projects
//           </Link>

//           {/* Action Links (GitHub & Live Link) */}
//           <div className="flex items-center gap-3">
//             {project.GithubLink && (
//               <a
//                 href={project.GithubLink}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all"
//               >
//                 <GitHubDark className="h-4 w-4" />
//                 Codebase
//               </a>
//             )}
//             {project.LiveLink && (
//               <a
//                 href={project.LiveLink}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-sm"
//               >
//                 <Globe className="h-4 w-4" />
//                 Live Demo
//               </a>
//             )}
//           </div>
//         </div>

//         {/* Project Title Title Section */}
//         <header className="max-w-3xl">
//           <h1 className="text-4xl font-black tracking-tighter sm:text-5xl text-slate-900">
//             {project.title}
//           </h1>
//         </header>

//         {/* 🛠️ Fluid Media Section: Container expands height naturally with NO cropping */}
// {imageCount > 0 && (
//   <section 
//     className={cn(
//       "grid gap-8 w-full mt-2",
//       imageCount === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
//     )}
//   >
//     {project.ProjectDetailsImages.map((image, index) => (
//       <div
//         key={image}
//         className="w-full h-auto overflow-hidden rounded-[2rem] border border-slate-200/60 bg-slate-50/30 shadow-sm"
//       >
//         <img
//           src={image}
//           alt={`${project.title} full frame ${index + 1}`}
//           className="w-full h-auto block object-contain"
//         />
//       </div>
//     ))}
//   </section>
// )}

//         {/* Two Column Layout for Specs & Details */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-4">
          
//           {/* Main Info Box */}
//           <div className="lg:col-span-8 space-y-6">
//             <h2 className="text-xl font-bold tracking-tight text-slate-900 uppercase tracking-wider text-xs text-[#00B9E8]">
//               Project overview
//             </h2>
//             <p className="text-base leading-8 text-slate-600 font-light max-w-none">
//               {project.description}
//             </p>
//           </div>

//           {/* Right Sticky Tech Stack Summary Box */}
//           <div className="lg:col-span-4 bg-slate-50/60 border border-slate-100 p-8 rounded-[2rem] h-fit space-y-6">
//             <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
//               Technologies used
//             </h3>
//             <div className="flex flex-wrap gap-3">
//               {project.skills.map((tech) => {
//                 const src = getSkillIcon(tech);
//                 return (
//                   <div 
//                     key={tech} 
//                     className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200/40 shadow-sm hover:border-[#00B9E8]/30 transition-all cursor-default group"
//                     title={tech}
//                   >
//                     <Image
//                       width={20}
//                       height={20}
//                       src={src}
//                       alt={tech}
//                       className="h-5 w-5 object-contain grayscale group-hover:grayscale-0 transition-all"
//                     />
//                     <span className="text-xs font-semibold text-slate-600">{tech}</span>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//         </div>

//       </div>
//     </main>
//   );
// }




import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Globe } from "lucide-react";
import { projects } from "@/data/projects";
import { getSkillIcon } from "@/lib/skillIcons";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { GitHubDark, GitHubLight } from "developer-icons";
import { Button } from "@/components/ui/button";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
    skills: string[];
  }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const imageCount = project.ProjectDetailsImages?.length || 0;

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-slate-900">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        
        {/* Top Header Navigation Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>

          {/* Action Call to Actions */}
          <div className="flex items-center gap-3">
            {project.GithubLink && (
              <a
                href={project.GithubLink}
                target="_blank"
                rel="noopener noreferrer"
                className=" items-center gap-2 text-sm font-medium  transition-all"
              >
                <Button variant="outline" size="lg" className="bg-black text-white hover:bg-blue-500 hover:text-white cursor-pointer transition-colors duration-200">
                  <GitHubLight size={16} />  
                  Codebase
                </Button>
              </a>
            )}
            {project.LiveLink && (
              <a
                href={project.LiveLink}
                target="_blank"
                rel="noopener noreferrer"
                className=" items-center gap-2  text-sm font-medium  transition-all "
              >
                <Button variant="outline" size="lg" className="bg-black text-white hover:bg-blue-500 hover:text-white cursor-pointer transition-colors duration-200">
                  <Globe className="h-4 w-4" />
                  Live Demo
                </Button>
              </a>
            )}
          </div>
        </div>

        {/* Project Title Header */}
        <header className="max-w-3xl">
          <h1 className="text-4xl font-black tracking-tighter sm:text-5xl text-slate-900">
            {project.title}
          </h1>
        </header>

        {/* Fluid Image Layout (Width matches container, height auto-expands, NO cropping) */}
        {imageCount > 0 && (
          <section 
            className={cn(
              "grid gap-8 w-full mt-2 items-start",
              imageCount === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
            )}
          >
            {project.ProjectDetailsImages.map((image, index) => (
              <div
                key={image}
                className="w-full h-auto overflow-hidden rounded-[2rem] border border-slate-200/60 bg-slate-50/30 shadow-sm"
              >
                <img
                  src={image}
                  alt={`${project.title} full frame screenshot ${index + 1}`}
                  className="w-full h-auto block object-contain"
                />
              </div>
            ))}
          </section>
        )}

        {/* Project Description (Full Width Stack) */}
        <div className="max-w-5xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Project overview
          </h2>
          <p className="text-base leading-7 text-slate-600 font-light">
            {project.detailDescription}
          </p>
        </div>

        {/*  Skills Displayed in a Clean Row Right Below Description */}
        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Technologies used
          </h2>
          <div className="flex flex-wrap items-center gap-4 mt-2">
            {project.skills.map((tech) => {
              const src = getSkillIcon(tech);
              return (
                <div 
                  key={tech} 
                  className="flex items-center justify-center p-0  transition-all  group relative"
                  title={tech}
                >
                  <Image
                    width={32}
                    height={32}
                    src={src}
                    alt={tech}
                    className="h-8 w-8 object-contain  transition-all duration-300"
                  />
                  
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </main>
  );
}