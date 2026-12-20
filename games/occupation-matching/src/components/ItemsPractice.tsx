import { useState } from "react";
import { distractorCount, items, workplaces } from "../content";
import type { Notice, Occupation, SubmitResult } from "../types";
import { buildChoices } from "../utils/choices";
import { cardState, scoreChoices } from "../utils/scoring";
import { loadRecentIds, loadStats, pushRecentId, saveRecentIds, saveStats, updateStatsAfterSubmit } from "../utils/storage";
import Icon from "./Icon";
import PictureCard from "./PictureCard";
import PracticeScreen from "./PracticeScreen";
import Sentence from "./Sentence";

const WORKPLACE_DISTRACTORS = 3;

function newRound(job: Occupation) {
  return {
    items: buildChoices(items, job.itemIds, distractorCount, job.avoidIds),
    workplaces: buildChoices(workplaces, [job.workplaceId], WORKPLACE_DISTRACTORS, job.avoidIds),
  };
}

const names = (pictures: { zh: string }[]) => pictures.map((picture) => picture.zh).join("、");

/** 玩法一：選出相關物品，再選工作場所，兩樣都選了才可以提交。 */
export default function ItemsPractice({ occupation: job }: { occupation: Occupation }) {
  const [round, setRound] = useState(() => newRound(job));
  const [tab, setTab] = useState<"items" | "workplace">("items");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [workplaceId, setWorkplaceId] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [result, setResult] = useState<SubmitResult | null>(null);

  const submitted = result !== null;
  const workplace = workplaces.find((place) => place.id === workplaceId);
  const correctWorkplace = workplaces.find((place) => place.id === job.workplaceId)!;
  const workplaceIsCorrect = workplaceId === job.workplaceId;
  const itemsDone = scoreChoices(round.items, selectedIds, job.itemIds).isPerfect;

  function reset() {
    setRound(newRound(job));
    setSelectedIds([]);
    setWorkplaceId(null);
    setNotice(null);
    setResult(null);
  }

  function toggleItem(id: string) {
    const item = items.find((picture) => picture.id === id)!;
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((other) => other !== id));
      setNotice(null);
      return;
    }
    setSelectedIds([...selectedIds, id]);
    setNotice(
      job.itemIds.includes(id)
        ? { tone: "good", text: `正確：${item.zh}是相關物品` }
        : { tone: "bad", text: `再試試：${item.zh}不是這題的正確物品` },
    );
  }

  function selectWorkplace(id: string) {
    setWorkplaceId(id);
    setNotice(
      id === job.workplaceId
        ? { tone: "good", text: `正確，${job.zh}在${correctWorkplace.zh}工作。` }
        : { tone: "bad", text: `再試試，這不是${job.zh}工作的地方。` },
    );
  }

  function changeTab(next: typeof tab) {
    setTab(next);
    setNotice(null);
  }

  function submit() {
    if (selectedIds.length === 0) {
      setTab("items");
      setNotice({ tone: "plain", text: "請先選擇物品" });
      return;
    }
    if (!workplaceId) {
      setTab("workplace");
      setNotice({ tone: "plain", text: "請先選擇工作場所" });
      return;
    }

    const score = scoreChoices(round.items, selectedIds, job.itemIds);
    const finalScore = { ...score, isPerfect: score.isPerfect && workplaceIsCorrect };
    saveStats(updateStatsAfterSubmit(loadStats(), job.id, finalScore, job.itemIds.length));
    saveRecentIds(pushRecentId(loadRecentIds(), job.id));
    setResult(score);
    setNotice(null);
  }

  const lines: string[] = [];
  if (result) {
    const parts = [`選對了 ${result.correctSelected.length} / ${job.itemIds.length} 件物品`];
    if (result.missedCorrect.length) parts.push(`漏選：${names(result.missedCorrect)}`);
    if (result.wrongSelected.length) parts.push(`多選：${names(result.wrongSelected)}`);
    lines.push(result.isPerfect ? `找到全部 ${job.itemIds.length} 件物品` : parts.join("；"));
    lines.push(
      workplaceIsCorrect
        ? `${job.zh}在${correctWorkplace.zh}工作`
        : `工作場所答案是${correctWorkplace.zh}，你選了${workplace?.zh}`,
    );
  }

  return (
    <PracticeScreen
      title={tab === "items" ? `找出和${job.zh}有關的物品` : `${job.zh}在哪裏工作？`}
      mode="items"
      occupation={job}
      notice={notice}
      result={result && { isPerfect: result.isPerfect && workplaceIsCorrect, lines }}
      onClear={reset}
      onAgain={() => {
        reset();
        setTab("items");
      }}
      onSubmit={submit}
    >
      <div className="tabs" role="group" aria-label="物品或場所">
        <button type="button" aria-pressed={tab === "items"} onClick={() => changeTab("items")}>
          物品{itemsDone && <Icon name="tick" />}
        </button>
        <button type="button" aria-pressed={tab === "workplace"} onClick={() => changeTab("workplace")}>
          場所{workplaceIsCorrect && <Icon name="tick" />}
        </button>
      </div>
      <div className="sheet tabbed">
        {tab === "items" ? (
          <div className="grid many">
            {round.items.map((item) => (
              <PictureCard
                key={item.id}
                picture={item}
                state={cardState(item.id, selectedIds, job.itemIds, submitted)}
                selected={selectedIds.includes(item.id)}
                disabled={submitted}
                onSelect={toggleItem}
              />
            ))}
          </div>
        ) : (
          <>
            <Sentence before={`${job.zh}在`} after="工作" picture={workplace} />
            <div className="grid four">
              {round.workplaces.map((place) => (
                <PictureCard
                  key={place.id}
                  picture={place}
                  state={cardState(place.id, workplaceId ? [workplaceId] : [], [job.workplaceId], submitted)}
                  selected={workplaceId === place.id}
                  disabled={submitted}
                  onSelect={selectWorkplace}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </PracticeScreen>
  );
}
