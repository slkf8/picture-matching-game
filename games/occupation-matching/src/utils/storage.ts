import type { ActivityStats, SubmitResult } from "../types";

const STATS_KEY = "picture-matching:v1:stats";
const RECENT_KEY = "picture-matching:v1:recent";
const MAX_RECENT = 5;

export function loadStats(): Record<string, ActivityStats> {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ActivityStats>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/** 儲存空間不可用時（例如私密瀏覽）只是不留紀錄，不影響練習。 */
function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 忽略
  }
}

export function saveStats(stats: Record<string, ActivityStats>): void {
  save(STATS_KEY, stats);
}

export function loadRecentIds(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function saveRecentIds(ids: string[]): void {
  save(RECENT_KEY, ids.slice(0, MAX_RECENT));
}

export function updateStatsAfterSubmit(
  stats: Record<string, ActivityStats>,
  activityId: string,
  result: SubmitResult,
  totalCorrect: number,
): Record<string, ActivityStats> {
  const previous = stats[activityId] ?? {
    activityId,
    timesPlayed: 0,
    correctCount: 0,
    wrongCount: 0,
  };
  const next: ActivityStats = {
    ...previous,
    timesPlayed: previous.timesPlayed + 1,
    correctCount: previous.correctCount + (result.isPerfect ? 1 : 0),
    wrongCount: previous.wrongCount + (result.isPerfect ? 0 : 1),
    lastPlayedAt: new Date().toISOString(),
    lastScore: {
      correctSelected: result.correctSelected.length,
      totalCorrect,
      extraWrongSelected: result.wrongSelected.length,
      missedCorrect: result.missedCorrect.length,
    },
  };

  return {
    ...stats,
    [activityId]: next,
  };
}

export function pushRecentId(recentIds: string[], activityId: string): string[] {
  return [activityId, ...recentIds.filter((id) => id !== activityId)].slice(0, MAX_RECENT);
}
