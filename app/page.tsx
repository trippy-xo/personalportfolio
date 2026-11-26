import Link from "next/link";
import { AboutSection } from "@/components/sections/about-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";
import { GithubSection } from "@/components/sections/github-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MobileNavigation } from "@/components/sections/mobile-navigation";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { TimelineSection } from "@/components/sections/timeline-section";
import { socials } from "@/data/portfolio";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lawrence Belik",
  jobTitle: ["Graduate Engineer - NOC", "Full Stack Developer"],
  sameAs: socials
    .filter((social) => social.href.startsWith("https://"))
    .map((social) => social.href),
};

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0B]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
          <Link href="#top" className="text-lg font-semibold tracking-[0.2em] text-white uppercase">
            Lawrence
          </Link>
          <nav aria-label="Primary" className="hidden gap-6 text-sm text-zinc-400 md:flex">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
          <MobileNavigation items={navItems} />
        </div>
      </header>

      <main className="min-h-screen bg-[#0B0B0B] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div id="top">
          <HeroSection />
        </div>
        <AboutSection />
        <SkillsSection />
        <TimelineSection />
        <ProjectsSection />
        <CertificationsSection />
        <GithubSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
