import type { ReactNode } from "react";
import Icon from "./Icon";

type ScreenProps = {
  title: string;
  back: { href: string; label: string };
  action?: ReactNode;
  /** 選擇畫面上方掛卡片的橫桿 */
  rail?: boolean;
  children: ReactNode;
};

export default function Screen({ title, back, action, rail, children }: ScreenProps) {
  return (
    <div className="screen">
      <header className="top">
        <a className="button" href={back.href}>
          <Icon name="back" />
          {back.label}
        </a>
        <h1>{title}</h1>
        {action}
      </header>
      {rail && <div className="rail" />}
      {children}
    </div>
  );
}
