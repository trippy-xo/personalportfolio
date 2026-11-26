import { AnimatedSection } from "@/components/sections/animated-section";
import { githubStats } from "@/data/portfolio";

export function GithubSection() {
  return (
    <section id="github" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[#111111]/90 p-8 shadow-[0_0_60px_rgba(0,0,0,0.25)] sm:p-12 lg:p-16">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-[0.32em] text-sky-300">GitHub</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Open-source work, practical experimentation, and continuous development.</h2>
            <p className="mt-5 text-lg leading-8 text-zinc-400">
              Repository activity is a reflection of ongoing learning, iterative problem solving, and production-minded development habits.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="grid gap-4 sm:grid-cols-2">
            {githubStats.map((item) => (
              <div key={item.label} className="rounded-[1.25rem] border border-white/10 bg-[#121212] p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-zinc-400">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
