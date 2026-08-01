import type { Metadata } from "next";
import TermsClient from "./TermsClient";

export const metadata: Metadata = {
  title: "Algemene voorwaarden | Devriese Software",
  description:
    "De algemene voorwaarden van Devriese Software: offertes, betalingen, opleveringen, eigendom van code, aansprakelijkheid en support.",
  alternates: { canonical: "https://devriesesoftware.be/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return <TermsClient />;
}
