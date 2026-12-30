import listings from "./listings.json";
import projects from "./projects.json";

const bySlug = new Map(projects.map((project) => [project.slug, project]));

export function findProject(slug: string) {
  return bySlug.get(slug);
}

export const projectParams = projects.map(({ slug }) => ({ slug }));

// Send each interactive component only the fields it renders.
export const featuredProjects = projects.map(({ slug, title, intro, author, hero }) => ({
  slug,
  title,
  intro,
  author,
  image: slug === "dorehami" ? "/assets/cards.webp" : hero,
}));

export const galleryProjects = listings.projects.map((item) => {
  const project = findProject(item.slug);
  if (!project) throw new Error("Missing portfolio project: " + item.slug);
  const { author, role, thumb } = project;
  return { ...item, author, role, thumb };
});

export type FeaturedProject = (typeof featuredProjects)[number];
export type GalleryProject = (typeof galleryProjects)[number];
