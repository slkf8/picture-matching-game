import type { ReactNode } from "react";
import { go, pickRandom, routeTo } from "../route";
import type { Notice, Occupation, PracticeMode } from "../types";
import { OccupationBadge } from "./Badge";
import Confetti from "./Confetti";
import Screen from "./Screen";

type PracticeScreenProps = {
  title: string;
  mode: PracticeMode;
  occupation: Occupation;
  notice: Notice | null;
  /** 提交後才有 */
  result: { isPerfect: boolean; lines: string[] } | null;
  onClear: () => void;
  onSubmit: () => void;
  onAgain: () => void;
  children: ReactNode;
};

/** 兩種玩法共用的練習畫面：左邊人物、右邊題目、下方提示和按鈕。 */
export default function PracticeScreen(props: PracticeScreenProps) {
  const { title, mode, occupation, notice, result, onClear, onSubmit, onAgain, children } = props;

  return (
    <Screen
      title={title}
      back={{ href: routeTo(mode), label: "選職業" }}
      action={
        <a className="button" href={routeTo(mode === "items" ? "duties" : "items", occupation.id)}>
          換玩法
        </a>
      }
    >
      <main className="practice">
        <div className="hanger person">
          <OccupationBadge occupation={occupation} stamped={result?.isPerfect} />
        </div>
        <section className="question">{children}</section>
      </main>

      <footer className="bottom">
        <div className="message" role="status">
          {result ? (
            <>
              <strong className={result.isPerfect ? "good" : "bad"}>{result.isPerfect ? "答對了！" : "還差一點"}</strong>
              <span>
                {result.lines.map((line) => (
                  <span className="line" key={line}>
                    {line}
                  </span>
                ))}
              </span>
            </>
          ) : (
            notice && <span className={notice.tone}>{notice.text}</span>
          )}
        </div>
        {result ? (
          <>
            <button type="button" className="button" onClick={onAgain}>
              再做一次
            </button>
            <button type="button" className="button primary" onClick={() => go(mode, pickRandom(occupation.id).id)}>
              隨機下一題
            </button>
          </>
        ) : (
          <>
            <button type="button" className="button" onClick={onClear}>
              清除選擇
            </button>
            <button type="button" className="button primary" onClick={onSubmit}>
              提交答案
            </button>
          </>
        )}
      </footer>
      {result?.isPerfect && <Confetti />}
    </Screen>
  );
}
