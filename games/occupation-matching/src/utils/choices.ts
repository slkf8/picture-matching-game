import type { Picture } from "../types";
import { shuffleArray } from "./shuffle";

/** 正確圖卡加上隨機干擾項，再洗牌。avoidIds 內的圖卡不會當干擾項。 */
export function buildChoices(
  pool: Picture[],
  correctIds: string[],
  distractorCount: number,
  avoidIds: string[],
): Picture[] {
  const correct = pool.filter((picture) => correctIds.includes(picture.id));
  const distractors = pool.filter((picture) => !correctIds.includes(picture.id) && !avoidIds.includes(picture.id));

  return shuffleArray([...correct, ...shuffleArray(distractors).slice(0, distractorCount)]);
}
