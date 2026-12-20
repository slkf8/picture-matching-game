import { useSyncExternalStore } from "react";
import { occupations } from "./content";
import type { Occupation, PracticeMode } from "./types";
import { pickWeightedRandomActivity } from "./utils/randomPicker";
import { loadRecentIds, loadStats } from "./utils/storage";

/** 畫面由網址決定：#/ 選玩法、#/items 選職業、#/items/firefighter 練習。瀏覽器的返回也能用。 */
export type Route = { mode?: PracticeMode; occupation?: Occupation };

export const routeTo = (mode?: PracticeMode, occupationId?: string) =>
  `#/${[mode, occupationId].filter(Boolean).join("/")}`;

export function go(mode: PracticeMode, occupationId: string) {
  window.location.hash = routeTo(mode, occupationId);
}

export function pickRandom(currentId?: string): Occupation {
  return pickWeightedRandomActivity(occupations, loadStats(), loadRecentIds(), currentId);
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  const [, mode, occupationId] = hash.split("/");
  if (mode !== "items" && mode !== "duties") return {};
  return { mode, occupation: occupations.find((job) => job.id === occupationId) };
}
