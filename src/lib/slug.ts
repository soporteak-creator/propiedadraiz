export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function propertyUrlSegment(property: { id: string; titulo: string }): string {
  const slug = slugify(property.titulo);
  return slug ? `${property.id}-${slug}` : property.id;
}

export function propertyIdFromSegment(segment: string): string {
  const dashIndex = segment.indexOf("-");
  return dashIndex === -1 ? segment : segment.slice(0, dashIndex);
}
