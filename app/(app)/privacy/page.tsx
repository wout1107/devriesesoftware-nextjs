import type { Metadata } from "next";
import PrivacyClient from "./PrivacyClient";

export const metadata: Metadata = {
  title: "Privacybeleid | Devriese Software",
  description:
    "Hoe Devriese Software persoonsgegevens verwerkt, bewaart en beveiligt — conform de GDPR. Uw rechten en onze contactgegevens op één pagina.",
  alternates: { canonical: "https://devriesesoftware.be/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
