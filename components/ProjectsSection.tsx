import { AnimatedHikeCard } from "@/components/ProjectCard";

import { projects } from "@/data/projects";

export default function ProjectSection() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-24">
      <div className="mb-10 flex items-end justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">
             Projects
          </h2>
          <p className="mt-4 text-slate-500 max-w-2xl leading-relaxed font-light text-lg">
           Collection of my projects.
          </p>
        </div>
      </div>

      <div className="grid w-full gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <AnimatedHikeCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
