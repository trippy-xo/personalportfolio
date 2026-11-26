import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { AnimatedSection } from "@/components/sections/animated-section";
import { Button } from "@/components/ui/button";

const contactLinks = [
  { label: "Email", href: "mailto:lawrencebrianbelik@gmail.com", icon: FaEnvelope },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lawrence-brian-belik-393456382/",
    icon: FaLinkedin,
  },
  { label: "GitHub", href: "https://github.com/trippy-xo", icon: FaGithub },
];

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-24 sm:px-8 lg:px-12">
      <AnimatedSection className="mx-auto max-w-7xl rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-sky-500/10 via-[#121212] to-[#121212] p-8 shadow-[0_0_60px_rgba(59,130,246,0.12)] sm:p-12 lg:p-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Let&apos;s connect and create something impactful.</h2>
            <p className="mt-5 text-lg leading-8 text-zinc-400">
              I&apos;m always open to discussing technology, exploring new opportunities, and collaborating on projects that solve real-world problems. Whether you&apos;re a recruiter, fellow technology professional, or potential collaborator, I&apos;d be glad to connect.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="mailto:lawrencebrianbelik@gmail.com">
                <FaEnvelope className="h-4 w-4" />
                Send me an Email
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {contactLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-sky-400/40 hover:text-white"
              >
                <Icon className="h-4 w-4" />
                {link.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            );
          })}
        </div>
      </AnimatedSection>
    </section>
  );
}
