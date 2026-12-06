import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/BrandIcons";

const socials = [
  {
    label: "GitHub profile",
    href: "https://github.com/Emransani01",
    icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn profile",
    href: "https://www.linkedin.com/in/emran-hossain-e1/",
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "Send an email",
    href: "mailto:emransani01@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "Chat on WhatsApp",
    href: "https://wa.me/8801818779371",
    icon: WhatsappIcon,
    external: true,
  },
];

export default function Hero() {
  return (
    <section id="home" className="border-b border-line bg-page">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-4 pt-24 pb-16 sm:px-6 md:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="order-2 md:order-1 md:col-span-7">
          <h1 className="mt-6">
            <span className="block text-sm font-semibold tracking-[0.2em] text-muted uppercase">
              Hi, I&apos;m
            </span>{" "}
            <span className="mt-2 block text-5xl font-extrabold tracking-tight text-strong sm:text-6xl lg:text-7xl">
              <span className="gradient-text">Emran</span>
            </span>{" "}
            <span className="mt-3 block text-xl font-semibold text-body sm:text-2xl">
              Full-Stack Web Developer
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I build fast, accessible web applications with Next.js, React,
            TypeScript, Node.js, and MongoDB. I&apos;m looking for a remote
            internship or junior full-stack role where I can contribute to real
            products and keep growing as a developer.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-lg shadow-accent/20 transition-colors hover:bg-accent-hover"
            >
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line-strong bg-card-strong px-5 py-3 text-sm font-semibold text-body transition-colors hover:border-accent hover:bg-card-hover hover:text-strong"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line-strong bg-card-strong px-5 py-3 text-sm font-semibold text-body transition-colors hover:border-accent hover:bg-card-hover hover:text-strong"
            >
              <Mail size={16} aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="text-xs font-semibold tracking-wider text-muted uppercase">
              Find me online
            </span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <div className="flex items-center gap-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noreferrer" : undefined}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong bg-card-strong text-body transition-colors hover:border-accent hover:bg-card-hover hover:text-accent-text"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2 md:col-span-5 md:justify-end">
          <div className="relative w-60 sm:w-72 lg:w-80">
            <div
              className="absolute -inset-3 rounded-3xl border border-accent-soft-border bg-accent-soft"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line-strong bg-card-strong shadow-2xl shadow-slate-900/20 dark:shadow-black/50">
              <Image
                src="/images/Emran.jpg"
                alt="Portrait of Emran, full-stack web developer"
                fill
                preload
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
