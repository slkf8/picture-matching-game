import DutyPractice from "./components/DutyPractice";
import ItemsPractice from "./components/ItemsPractice";
import { ModeScreen, OccupationScreen } from "./components/PickScreens";
import { useRoute } from "./route";

export default function App() {
  const { mode, occupation } = useRoute();

  if (!mode) return <ModeScreen />;
  if (!occupation) return <OccupationScreen mode={mode} />;

  const Practice = mode === "items" ? ItemsPractice : DutyPractice;
  return <Practice key={occupation.id} occupation={occupation} />;
}
