import type { CardState, Picture } from "../types";
import Icon from "./Icon";
import { useTap } from "./useTap";

type PictureCardProps = {
  picture: Picture;
  state: CardState;
  selected: boolean;
  disabled: boolean;
  onSelect: (id: string) => void;
};

export default function PictureCard({ picture, state, selected, disabled, onSelect }: PictureCardProps) {
  const tap = useTap(() => onSelect(picture.id), disabled);

  return (
    <button
      type="button"
      className={`card picture ${state}`}
      aria-pressed={selected}
      disabled={disabled}
      {...tap}
    >
      <img src={picture.image} alt="" draggable={false} />
      <span className="words">
        {picture.zh} <small lang="en">{picture.en}</small>
      </span>
      {(state === "ok" || state === "no") && (
        <span className="mark">
          <Icon name={state === "ok" ? "tick" : "cross"} />
        </span>
      )}
      {state === "missed" && <span className="missed-label">漏選</span>}
    </button>
  );
}
