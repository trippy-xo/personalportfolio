"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { Button, buttonVariants } from "@/components/ui/button";
import { socials } from "@/data/portfolio";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Github: FaGithub,
  Linkedin: FaLinkedin,
  Mail: FaEnvelope,
};

const contactEmail = socials.find((social) => social.label === "Email")?.href
  .replace(/^mailto:/, "")
  .trim();

if (!contactEmail) {
  throw new Error("An email address is required to generate the CV request link.");
}

const cvRequestHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
  "Request for CV - Lawrence Belik"
)}&body=${encodeURIComponent(
  "Hello Lawrence, I would like to request a copy of your CV for professional consideration. Thank you."
)}`;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_35%)]" />
      <div className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:70px_70px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-sm text-sky-300">
            <span className="mr-2 h-2 w-2 rounded-full bg-sky-400" />
            NETWORK OPERATIONS & WEB DEVELOPMENT
          </div>

          <p className="mb-4 text-sm uppercase tracking-[0.34em] text-zinc-400">Hello, I&apos;m</p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
            Lawrence Belik
          </h1>

          <div className="mt-5 space-y-2 text-xl font-medium text-zinc-300 sm:text-2xl">
            <p>Graduate Engineer - NOC</p>
            <p>Full Stack Developer</p>
          </div>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
            Building reliable network infrastructure and modern web applications, with a focus on solving real-world problems through technology.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild variant="secondary" size="lg">
              <Link href="#projects" className="group">
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <a href={cvRequestHref} className={buttonVariants({ variant: "secondary", size: "lg" })}>
              Request CV
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="rounded-full border border-white/10 bg-white/5 p-3 text-zinc-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-transparent to-transparent blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#121212] p-4 shadow-[0_0_60px_rgba(59,130,246,0.12)]">
            <Image
              src="/img/portfolio-hero.webp"
              alt="Lawrence Belik portrait"
              width={1086}
              height={1448}
              sizes="(min-width: 1376px) 515px, (min-width: 1024px) calc(45vw - 104px), (min-width: 640px) calc(100vw - 96px), calc(100vw - 80px)"
              preload
              className="h-[560px] w-full rounded-[1.5rem] object-cover object-top sm:h-[640px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
