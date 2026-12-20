import type { Picture } from "../types";

/** 句子練習，例如「消防員在 ＿＿ 工作」，選了圖卡就填進空格。 */
export default function Sentence({ before, after, picture }: { before: string; after?: string; picture?: Picture }) {
  return (
    <p className="sentence">
      {before}
      {picture ? (
        <span className="blank filled">
          <img src={picture.image} alt="" draggable={false} />
          {picture.zh}
        </span>
      ) : (
        <span className="blank" role="img" aria-label="空格" />
      )}
      {after}
    </p>
  );
}
