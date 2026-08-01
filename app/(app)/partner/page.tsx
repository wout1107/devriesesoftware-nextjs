import type { Metadata } from "next";
import PartnerClient from "./PartnerClient";

export const metadata: Metadata = {
  title: "White label development partner | Devriese Software",
  description:
    "Bureaus besteden hun development bij ons uit: pixel-perfect code, eigen Europese hosting en volledige white label. Team van 5 specialisten achter de schermen.",
  alternates: { canonical: "https://devriesesoftware.be/partner" },
  openGraph: {
    title: "White label development partner | Devriese Software",
    description:
      "Jullie leveren het design, wij de code, de hosting en het beheer — volledig op de achtergrond.",
    url: "https://devriesesoftware.be/partner",
    type: "website",
    locale: "nl_BE",
  },
};

export default function PartnerPage() {
  return <PartnerClient />;
}
