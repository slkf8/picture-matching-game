/** 一張可以選的圖卡：物品、場所或職責。 */
export type Picture = {
  id: string;
  zh: string;
  en: string;
  image: string;
};

export type Occupation = Picture & {
  /** 職員證上的號碼，按 content.json 的次序 */
  number: string;
  color: string;
  itemIds: string[];
  workplaceId: string;
  dutyId: string;
  /** 對這個職業有爭議、不可以當干擾項的圖卡 id */
  avoidIds: string[];
};

export type PracticeMode = "items" | "duties";

/** 圖卡的顯示狀態：ok 選對、no 選錯、missed 漏選、dim 提交後淡化 */
export type CardState = "idle" | "ok" | "no" | "missed" | "dim";

export type Notice = { text: string; tone: "good" | "bad" | "plain" };

export type SubmitResult = {
  correctSelected: Picture[];
  wrongSelected: Picture[];
  missedCorrect: Picture[];
  isPerfect: boolean;
};

export type ActivityStats = {
  activityId: string;
  timesPlayed: number;
  correctCount: number;
  wrongCount: number;
  lastPlayedAt?: string;
  lastScore?: {
    correctSelected: number;
    totalCorrect: number;
    extraWrongSelected: number;
    missedCorrect: number;
  };
};
