"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import SectionHeading from "@/components/SectionHeading";
import { projectsData, type Project } from "@/data/projectsData";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeProject) return;

    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusable = dialog?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );

    focusable?.[0]?.focus();

    // Hide the rest of the page from assistive technology and make it
    // non-interactive while the modal is open. Every sibling along the
    // modal's ancestor chain is covered, so the modal itself stays active.
    const hiddenBackground: {
      element: HTMLElement;
      wasInert: boolean;
      ariaHidden: string | null;
    }[] = [];

    let branch: HTMLElement | null = dialog;

    while (branch && branch !== document.body) {
      const parent = branch.parentElement;
      if (!parent) break;

      for (const sibling of Array.from(parent.children)) {
        if (sibling === branch || !(sibling instanceof HTMLElement)) continue;

        hiddenBackground.push({
          element: sibling,
          wasInert: sibling.hasAttribute("inert"),
          ariaHidden: sibling.getAttribute("aria-hidden"),
        });
        sibling.setAttribute("inert", "");
        sibling.setAttribute("aria-hidden", "true");
      }

      branch = parent;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
        return;
      }

      if (event.key !== "Tab" || !focusable || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;

      for (const { element, wasInert, ariaHidden } of hiddenBackground) {
        if (!wasInert) element.removeAttribute("inert");

        if (ariaHidden === null) {
          element.removeAttribute("aria-hidden");
        } else {
          element.setAttribute("aria-hidden", ariaHidden);
        }
      }

      previouslyFocused?.focus();
    };
  }, [activeProject]);

  return (
    <section id="projects" className="bg-page py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured"
          accent="Projects"
          subtitle="Five selected projects spanning full-stack platforms and React front-ends."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-lg transition-colors hover:border-accent"
            >
              <div className="relative aspect-[2/1] overflow-hidden border-b border-line bg-elevated">
                <Image
                  src={project.image}
                  alt={`${project.name} project screenshot`}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 right-3 rounded-md border border-accent-soft-border bg-elevated/95 px-2.5 py-1 text-xs font-medium text-accent-text backdrop-blur-md">
                  {project.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-strong">
                  <Link
                    href={`/project/${project.id}`}
                    className="transition-colors hover:text-accent-text"
                  >
                    {project.name}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                  {project.shortDescription}
                </p>

                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label={`${project.name} technologies`}
                >
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-line bg-card-strong px-2 py-1 text-xs text-body"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-accent-soft-border bg-accent-soft px-3 py-2 text-xs font-semibold text-accent-soft-text transition-colors hover:border-accent"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      Live Demo
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-line bg-card-strong px-3 py-2 text-xs font-semibold text-body transition-colors hover:border-accent hover:text-strong"
                    >
                      <GithubIcon className="h-4 w-4" />
                      {project.backendLink
                        ? "Client Repository"
                        : "GitHub Repository"}
                    </a>
                  </div>

                  {project.backendLink ? (
                    <a
                      href={project.backendLink}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-card-strong px-3 py-2 text-xs font-semibold text-body transition-colors hover:border-accent hover:text-strong"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Server Repository
                    </a>
                  ) : null}

                  <button
                    type="button"
                    onClick={(event) => {
                      event.currentTarget.focus();
                      setActiveProject(project);
                    }}
                    aria-haspopup="dialog"
                    aria-expanded={activeProject?.id === project.id}
                    aria-controls={
                      activeProject?.id === project.id
                        ? "project-dialog"
                        : undefined
                    }
                    className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-muted transition-colors hover:bg-card-hover hover:text-accent-text"
                  >
                    More details
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-overlay p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
        >
          <div
            ref={dialogRef}
            id="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-line-strong bg-elevated shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-3 right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-elevated/90 text-body backdrop-blur-md transition-colors hover:text-strong"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
              <div className="relative aspect-[2/1] border-b border-line bg-elevated">
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.name} project screenshot`}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-accent-text uppercase">
                    {activeProject.tag}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-2 text-2xl font-bold text-strong"
                  >
                    {activeProject.name}
                  </h3>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-semibold tracking-wider text-body uppercase">
                    Technology Stack
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-accent-soft-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-text"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-1 text-sm font-semibold tracking-wider text-body uppercase">
                    Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-body">
                    {activeProject.fullDescription}
                  </p>
                </div>

                {activeProject.challenges?.length ? (
                  <div>
                    <h4 className="mb-2 text-sm font-semibold tracking-wider text-amber-700 uppercase dark:text-amber-400">
                      Challenges Faced
                    </h4>
                    <ul className="list-inside list-disc space-y-1 text-sm text-body">
                      {activeProject.challenges.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {activeProject.futurePlans?.length ? (
                  <div>
                    <h4 className="mb-2 text-sm font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                      Future Plans
                    </h4>
                    <ul className="list-inside list-disc space-y-1 text-sm text-body">
                      {activeProject.futurePlans.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
                  <a
                    href={activeProject.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    Live Demo
                  </a>
                  <a
                    href={activeProject.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-card-strong px-4 py-2 text-sm font-semibold text-strong transition-colors hover:border-accent"
                  >
                    <GithubIcon className="h-4 w-4" />
                    {activeProject.backendLink
                      ? "Client Repository"
                      : "GitHub Repository"}
                  </a>
                  {activeProject.backendLink ? (
                    <a
                      href={activeProject.backendLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-card-strong px-4 py-2 text-sm font-semibold text-strong transition-colors hover:border-accent"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Server Repository
                    </a>
                  ) : null}
                  <Link
                    href={`/project/${activeProject.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent-text hover:text-accent-hover"
                  >
                    Full details page
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
