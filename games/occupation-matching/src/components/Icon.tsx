const PATHS = {
  back: "M15 5l-7 7 7 7",
  tick: "M5 12.5l4.5 4.5L19 7.5",
  cross: "M6.5 6.5l11 11M17.5 6.5l-11 11",
  shuffle: "M4 7h3.5c5 0 4 10 9 10H20M17 14l3 3-3 3M4 17h3.5c1.7 0 2.7-1.2 3.5-2.8M13 9.8C13.8 8.2 14.8 7 16.5 7H20M17 4l3 3-3 3",
};

export default function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
