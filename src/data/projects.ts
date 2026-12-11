import type { ProjectCategory, ProjectSummary } from "@/types";
import { images } from "./images";

/**
 * DEMONSTRATION projects. These are design concepts created to show the
 * kind of work GREENSCAPE does; they are not completed client work and are
 * always labelled "Concept project" in the interface.
 * Full case-study content is added in Phase 7.
 */
export const projectCategoryLabels: Record<ProjectCategory, string> = {
  residential: "Residential",
  commercial: "Commercial",
  institutional: "Institutional",
  "outdoor-living": "Outdoor Living",
  nursery: "Nursery",
  greenhouse: "Greenhouse",
  plantation: "Plantation",
};

export const projects: ProjectSummary[] = [
  {
    slug: "courtyard-residence",
    title: "The Courtyard Residence",
    category: "residential",
    location: "Location placeholder",
    summary:
      "A layered private garden built around a mature shade tree, with nursery-grown understorey planting and soft evening lighting.",
    cover: images.modernHomeGarden,
    isSample: true,
  },
  {
    slug: "campus-green-spine",
    title: "Campus Green Spine",
    category: "institutional",
    location: "Location placeholder",
    summary:
      "A shaded pedestrian avenue concept for an education campus, using native saplings planted in phases from our nursery.",
    cover: images.forestLight,
    isSample: true,
  },
  {
    slug: "poolside-terrace",
    title: "Poolside Terrace Garden",
    category: "outdoor-living",
    location: "Location placeholder",
    summary:
      "Low-water, salt-tolerant planting and clean lines that frame a contemporary pool terrace without crowding it.",
    cover: images.villaPoolGarden,
    isSample: true,
  },
  {
    slug: "propagation-house",
    title: "Propagation House",
    category: "greenhouse",
    location: "Location placeholder",
    summary:
      "A protected propagation concept with shade control and misting, designed to raise uniform seedlings year-round.",
    cover: images.seedlingTray,
    isSample: true,
  },
  {
    slug: "community-plantation-drive",
    title: "Community Plantation Drive",
    category: "plantation",
    location: "Location placeholder",
    summary:
      "A phased native-tree plantation plan with sapling supply, planting days and an aftercare schedule for survival.",
    cover: images.saplingInHands,
    isSample: true,
  },
];

export const projectHref = (slug: string) => `/projects/${slug}`;
