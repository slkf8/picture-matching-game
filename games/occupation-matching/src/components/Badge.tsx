import type { CSSProperties, ReactNode } from "react";
import type { Occupation } from "../types";
import Stamp from "./Stamp";

type BadgeFrameProps = {
  className?: string;
  color: string;
  label: string;
  number: string;
  children: ReactNode;
};

/** 用帶子和夾掛起來的證件，選玩法、選職業和練習畫面共用。 */
export function BadgeFrame({ className = "", color, label, number, children }: BadgeFrameProps) {
  return (
    <span className={`badge ${className}`} style={{ "--color": color } as CSSProperties}>
      <span className="strap" />
      <span className="clip" />
      <span className="strip">
        <span>{label}</span>
        <span>{number}</span>
      </span>
      {children}
    </span>
  );
}

export function OccupationBadge({ occupation, stamped }: { occupation: Occupation; stamped?: boolean }) {
  return (
    <BadgeFrame color={occupation.color} label="職員證" number={occupation.number}>
      <span className="bust">
        <img src={occupation.image} alt="" draggable={false} />
      </span>
      <span className="name">
        {occupation.zh}
        <small lang="en">{occupation.en}</small>
      </span>
      {stamped && <Stamp />}
    </BadgeFrame>
  );
}
