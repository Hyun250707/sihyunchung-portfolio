import type { Project } from "@/lib/types";

export function getProjectGalleryImages(project: Project): string[] {
  const gallery = project.images ?? [];

  if (project.thumbnail) {
    const rest = gallery.filter((image) => image !== project.thumbnail);
    return [project.thumbnail, ...rest];
  }

  return gallery;
}
