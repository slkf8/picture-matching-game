import type { CardState, Picture, SubmitResult } from "../types";

export function scoreChoices(choices: Picture[], selectedIds: string[], correctIds: string[]): SubmitResult {
  const selected = choices.filter((choice) => selectedIds.includes(choice.id));
  const correctSelected = selected.filter((choice) => correctIds.includes(choice.id));
  const wrongSelected = selected.filter((choice) => !correctIds.includes(choice.id));
  const missedCorrect = choices.filter((choice) => correctIds.includes(choice.id) && !selectedIds.includes(choice.id));

  return {
    correctSelected,
    wrongSelected,
    missedCorrect,
    isPerfect: wrongSelected.length === 0 && missedCorrect.length === 0,
  };
}

export function cardState(id: string, selectedIds: string[], correctIds: string[], submitted: boolean): CardState {
  const isCorrect = correctIds.includes(id);
  if (selectedIds.includes(id)) return isCorrect ? "ok" : "no";
  if (!submitted) return "idle";
  return isCorrect ? "missed" : "dim";
}
