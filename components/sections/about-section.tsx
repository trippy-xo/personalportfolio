import { AnimatedSection } from "@/components/sections/animated-section";

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[#111111]/90 p-8 shadow-[0_0_60px_rgba(0,0,0,0.25)] sm:p-12 lg:p-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-[0.32em] text-sky-300">About</p>
            <h2 className="mt-4 [overflow-wrap:anywhere] text-3xl font-semibold text-white sm:text-4xl">
              IT professional focused on Networking operations, Telecommunications, and Web development.
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="space-y-5 text-lg leading-8 text-zinc-400">
            <p>
Currently working as a Graduate Engineer within Vodafone PNG&apos;s Network Operations Centre (NOC), supporting network monitoring, incident management, and service assurance. My responsibilities include monitoring IP/MPLS tunnels and high-capacity backbone links, identifying and escalating network faults, analysing service impacts, and coordinating with technical teams to support service restoration.</p>
            <p>Alongside my network engineering experience, I have a background in server administration, IT support, and full-stack web development.</p>
            <div className="flex flex-wrap gap-3 pt-2 cursor-pointer">
              {[
                "Network Operations",
                "Telecommunications",
                "Web development",
              ].map((item) => (
                <span
                  key={item}
                  className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300 transition-colors duration-200 hover:border-sky-400/40 hover:bg-white/10 hover:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
