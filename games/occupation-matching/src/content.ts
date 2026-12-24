import content from "../content/content.json";
import type { Occupation, Picture } from "./types";

const images = import.meta.glob<string>("../content/*/*.webp", { eager: true, query: "?url", import: "default" });

export function imageUrl(kind: string, id: string): string {
  return images[`../content/${kind}/${id}.webp`];
}

function pictures(kind: string, table: Record<string, { zh: string; en: string }>): Picture[] {
  return Object.entries(table).map(([id, words]) => ({ id, ...words, image: imageUrl(kind, id) }));
}

export const items = pictures("items", content.items);
export const workplaces = pictures("workplaces", content.workplaces);
export const duties = pictures("duties", content.duties);
export const distractorCount = content.distractorCount;

export const occupations: Occupation[] = content.occupations.map((job, index) => ({
  id: job.id,
  number: String(index + 1).padStart(2, "0"),
  color: job.color,
  zh: job.zh,
  en: job.en,
  image: imageUrl("people", job.id),
  itemIds: job.items,
  workplaceId: job.workplace,
  dutyId: job.duty,
  avoidIds: job.avoid,
}));
