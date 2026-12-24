import { imageUrl, occupations } from "../content";
import { go, pickRandom, routeTo } from "../route";
import type { PracticeMode } from "../types";
import { BadgeFrame, OccupationBadge } from "./Badge";
import Icon from "./Icon";
import Screen from "./Screen";

const MODES: { id: PracticeMode; color: string; image: string; name: string; description: string }[] = [
  { id: "items", color: "#6f97dd", image: "items-workplace", name: "物品和場所", description: "找出 6 件相關物品，再選工作的地方" },
  { id: "duties", color: "#ee6f50", image: "duties", name: "職責", description: "選出這個人負責的工作" },
];

export function ModeScreen() {
  return (
    <Screen title="職業配對" back={{ href: "../../", label: "遊戲庫" }} rail>
      <main className="modes">
        {MODES.map((mode, index) => (
          <a className="hanger" key={mode.id} href={routeTo(mode.id)}>
            <BadgeFrame className="mode" color={mode.color} label="玩法" number={String(index + 1)}>
              <img src={imageUrl("modes", mode.image)} alt="" draggable={false} />
              <span className="about">
                <h2>{mode.name}</h2>
                <p>{mode.description}</p>
              </span>
            </BadgeFrame>
          </a>
        ))}
      </main>
    </Screen>
  );
}

export function OccupationScreen({ mode }: { mode: PracticeMode }) {
  return (
    <Screen
      title="選一個職業"
      rail
      back={{ href: routeTo(), label: "選玩法" }}
      action={
        <button type="button" className="button primary" onClick={() => go(mode, pickRandom().id)}>
          <Icon name="shuffle" />
          隨機
        </button>
      }
    >
      <main className="jobs">
        {occupations.map((job) => (
          <a className="hanger job" key={job.id} href={routeTo(mode, job.id)}>
            <OccupationBadge occupation={job} />
          </a>
        ))}
      </main>
    </Screen>
  );
}
