import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { AnimatedSection } from "@/components/sections/animated-section";
import { projects } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mb-10">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Featured Projects</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Turning ideas into functional solutions through technology and innovation.</h2>
        </AnimatedSection>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.title}
              delay={index * 0.06}
              className="group flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-[#121212] p-7 shadow-[0_0_40px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="cursor-default inline-flex items-center rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-300">
                    {project.status}
                  </div>
                  <h3 className="cursor-default mt-3 text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="cursor-default mt-3 text-base leading-7 text-zinc-400">{project.description}</p>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-300">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white hover:border-sky-400/40">
                    {tech}
                  </span>
                ))}
              </div>

              {project.githubUrl || project.liveUrl ? (
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  {project.githubUrl && (
                    <Link href={project.githubUrl} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-sky-400/40 hover:text-white">
                      <FaGithub className="h-4 w-4" />
                      GitHub
                    </Link>
                  )}
                  {project.liveUrl && (
                    <Link href={project.liveUrl} className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-[#0b0b0b] transition hover:bg-sky-400">
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              ) : null}
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
