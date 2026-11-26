import { AnimatedSection } from "@/components/sections/animated-section";
import { certifications } from "@/data/portfolio";

export function CertificationsSection() {
  return (
    <section id="certifications" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mb-10">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Certifications</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Professional credentials that reinforce my technical foundation.</h2>
        </AnimatedSection>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {certifications.map((item, index) => (
            <AnimatedSection
              key={item.title}
              delay={index * 0.05}
              className="rounded-[1.5rem] border border-white/10 bg-[#121212] p-6 shadow-[0_0_35px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30"
            >
              <p className="text-sm uppercase tracking-[0.26em] text-sky-300">{item.status}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.24em] text-slate-400">{item.organization}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
