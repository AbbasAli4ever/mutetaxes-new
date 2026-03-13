import { getTranslation } from "@/lib/translations";
import LandingPage from "@/components/LandingPage";

export default function RootPage() {
  const t = getTranslation("en");
  return <LandingPage t={t} locale="en" />;
}
