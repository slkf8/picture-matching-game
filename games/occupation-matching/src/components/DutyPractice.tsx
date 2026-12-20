import { useState } from "react";
import { duties } from "../content";
import type { Notice, Occupation } from "../types";
import { buildChoices } from "../utils/choices";
import { cardState } from "../utils/scoring";
import PictureCard from "./PictureCard";
import PracticeScreen from "./PracticeScreen";
import Sentence from "./Sentence";

const DUTY_DISTRACTORS = 3;

const newRound = (job: Occupation) => buildChoices(duties, [job.dutyId], DUTY_DISTRACTORS, job.avoidIds);

/** 玩法二：選出這個職業的職責。沿用舊版，不計入練習紀錄。 */
export default function DutyPractice({ occupation: job }: { occupation: Occupation }) {
  const [choices, setChoices] = useState(() => newRound(job));
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const selected = duties.find((duty) => duty.id === selectedId);
  const correct = duties.find((duty) => duty.id === job.dutyId)!;
  const isPerfect = selectedId === job.dutyId;

  function reset() {
    setChoices(newRound(job));
    setSelectedId(null);
    setNotice(null);
    setSubmitted(false);
  }

  function select(id: string) {
    const duty = duties.find((picture) => picture.id === id)!;
    setSelectedId(id);
    setNotice(
      id === job.dutyId
        ? { tone: "good", text: `正確：${duty.zh}是相關職責` }
        : { tone: "bad", text: `再試試：${duty.zh}不是這題的正確職責` },
    );
  }

  function submit() {
    if (!selectedId) {
      setNotice({ tone: "plain", text: "請先選擇職責" });
      return;
    }
    setSubmitted(true);
    setNotice(null);
  }

  const answer = `${job.zh}的職責是${correct.zh}`;

  return (
    <PracticeScreen
      title={`${job.zh}做什麼？`}
      mode="duties"
      occupation={job}
      notice={notice}
      result={submitted ? { isPerfect, lines: isPerfect ? [answer] : [answer, `你選了${selected?.zh}`] } : null}
      onClear={reset}
      onAgain={reset}
      onSubmit={submit}
    >
      <div className="sheet">
        <Sentence before={`${job.zh}的職責是`} picture={selected} />
        <div className="grid four">
          {choices.map((duty) => (
            <PictureCard
              key={duty.id}
              picture={duty}
              state={cardState(duty.id, selectedId ? [selectedId] : [], [job.dutyId], submitted)}
              selected={selectedId === duty.id}
              disabled={submitted}
              onSelect={select}
            />
          ))}
        </div>
      </div>
    </PracticeScreen>
  );
}
