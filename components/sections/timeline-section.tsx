import { AnimatedSection } from "@/components/sections/animated-section";
import { timeline } from "@/data/portfolio";

export function TimelineSection() {
  return (
    <section id="experience" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mb-10">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Experience</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Experience built through learning, problem-solving, and delivery.</h2>
        </AnimatedSection>

        <div className="cursor-default relative ml-2 border-l border-white/10 pl-8 sm:ml-0 sm:pl-12">
          {timeline.map((item, index) => (
            <AnimatedSection
              key={item.title}
              delay={index * 0.08}
              className="relative pb-10 last:pb-0"
            >
              <div className="absolute -left-[2.1rem] top-1 h-4 w-4 rounded-full border-4 border-[#0B0B0B] bg-sky-400 sm:-left-[2.45rem]" />
              <div className="rounded-[1.25rem] border border-white/10 bg-[#121212] p-6 shadow-[0_0_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-300">{item.period}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.24em] text-slate-400">{item.organization}</p>
                <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-400">{item.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
