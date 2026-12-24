import { STAR } from "./star";

/** 全部答對時蓋在職員證上的印章。下方已有文字結果，所以不用再讀出來。 */
export default function Stamp() {
  return (
    <svg className="stamp" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="91" fill="#fffdf6" stroke="currentColor" strokeWidth="7" />
      <circle cx="100" cy="100" r="77" fill="none" stroke="currentColor" strokeWidth="3" />
      <g fill="currentColor">
        <path transform="translate(79 29) scale(1.75)" d={STAR} />
        <path transform="translate(79 130) scale(1.75)" d={STAR} />
        <text x="100" y="117" textAnchor="middle" fontSize="45" fontWeight="900">
          答對了
        </text>
      </g>
    </svg>
  );
}
