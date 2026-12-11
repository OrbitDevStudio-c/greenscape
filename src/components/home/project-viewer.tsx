"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Check, MapPin } from "lucide-react";
import { projectCategoryLabels, projects } from "@/data/projects";
import { clearHash, enquireAbout, useHashTarget } from "@/lib/hash";
import { Modal } from "@/components/ui/modal";
import { Badge, DemoLabel } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/** Opens a concept project in place when the hash is `#project-<slug>`. */
export function ProjectViewer() {
  const [slug, setSlug] = useState<string | null>(null);
  useHashTarget(
    "project",
    useCallback((s: string) => {
      if (projects.some((p) => p.slug === s)) setSlug(s);
    }, []),
  );
  const close = useCallback(() => {
    setSlug(null);
    clearHash();
  }, []);
  const project = projects.find((p) => p.slug === slug) ?? null;

  return (
    <Modal open={project !== null} onClose={close} label={project?.title ?? "Project"} size="full">
      {project ? (
        <article className="grid lg:grid-cols-[1.15fr_1fr]">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]">
            <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="animate-hero-settle object-cover" />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <Badge tone="overlay">{projectCategoryLabels[project.category]}</Badge>
              {project.isSample ? <DemoLabel kind="concept" tone="overlay" /> : null}
            </div>
          </div>
          <div className="flex flex-col p-6 sm:p-10">
            <p className="flex items-center gap-1.5 text-sm text-ink/65">
              <MapPin className="size-4" aria-hidden="true" />
              {project.location}
            </p>
            <h2 className="mt-3 text-display-lg">{project.title}</h2>
            <p className="mt-4 text-lead text-ink/70">{project.summary}</p>
            <h3 className="label-caps mt-8 text-leaf-ink">What it brings together</h3>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[0.9375rem]">
                  <Check className="mt-0.5 size-4 shrink-0 text-leaf-ink" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            {project.isSample ? (
              <p className="mt-8 rounded-card border border-line bg-paper p-4 text-sm text-ink/65">
                This is an illustrative concept that shows our approach. It is not a completed client commission.
              </p>
            ) : null}
            <div className="mt-auto pt-8">
              <Button
                variant="solid"
                size="lg"
                withIcon
                onClick={() => {
                  close();
                  enquireAbout(`A project like "${project.title}"`);
                }}
              >
                Plan something similar
              </Button>
            </div>
          </div>
        </article>
      ) : null}
    </Modal>
  );
}
