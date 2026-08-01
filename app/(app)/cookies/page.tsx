import type { Metadata } from "next";
import CookiesClient from "./CookiesClient";

export const metadata: Metadata = {
  title: "Cookiebeleid | Devriese Software",
  description:
    "Welke cookies devriesesoftware.be gebruikt, waarvoor ze dienen en hoe u uw voorkeuren op elk moment kan aanpassen.",
  alternates: { canonical: "https://devriesesoftware.be/cookies" },
  robots: { index: true, follow: true },
};

export default function CookiesPage() {
  return <CookiesClient />;
}
