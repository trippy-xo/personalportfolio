import { AnimatedSection } from "@/components/sections/animated-section";
import { skillGroups } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mb-10">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Technical Skills</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Focused across networking, development, and cloud systems.</h2>
        </AnimatedSection>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <AnimatedSection
              key={group.title}
              delay={index * 0.06}
              className="rounded-[1.5rem] border border-white/10 bg-[#121212] p-6 shadow-[0_0_40px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30"
            >
              <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300 transition-colors duration-200 hover:bg-white/10 hover:text-white hover:border-sky-400/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
