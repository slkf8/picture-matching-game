import { useState, type CSSProperties } from "react";
import { STAR } from "./star";

const COLORS = ["#ee6f50", "#3fb0ac", "#6f97dd", "#7dbb62", "#f09bb0", "#ee8a2c", "#ab97da"];

/** 全對時的星星彩帶，約兩秒；不會擋住按鈕。 */
export default function Confetti() {
  const [pieces] = useState(() =>
    Array.from({ length: 60 }, (_, index) => ({
      isStar: index % 2 === 0,
      style: {
        left: `${Math.random() * 100}%`,
        color: COLORS[index % COLORS.length],
        animationDelay: `${Math.random() * 0.6}s`,
        "--turn": `${Math.round(Math.random() * 900 - 450)}deg`,
        "--drift": `${Math.round(Math.random() * 160 - 80)}px`,
      } as CSSProperties,
    })),
  );

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece, index) =>
        piece.isStar ? (
          <svg key={index} viewBox="0 0 24 24" style={piece.style}>
            <path fill="currentColor" d={STAR} />
          </svg>
        ) : (
          <i key={index} style={piece.style} />
        ),
      )}
    </div>
  );
}
