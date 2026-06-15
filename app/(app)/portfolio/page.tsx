/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import Grain from "@/components/site/Grain";
import "../home.css";
import "../sub.css";

export const metadata: Metadata = {
  title: "Portfolio — werk waar we trots op zijn | Devriese Software",
  description:
    "Van interieurstudio tot eventplatform — ontdek de websites en applicaties die we op maat bouwden, met oog voor snelheid, detail en het verhaal van de klant.",
  alternates: { canonical: "https://devriesesoftware.be/portfolio" },
};

export const revalidate = 60;

type PF = {
  id: string | number;
  name: string;
  category: string;
  description: string;
  url: string;
  alt: string;
  tech: string[];
  websiteUrl?: string;
};

async function loadProjects(): Promise<PF[]> {
  try {
    const payload = await getPayload({ config: configPromise });
    const { docs } = await payload.find({ collection: "projects", sort: "order", depth: 2, limit: 100 });
    return docs.map((p) => ({
      id: p.id,
      name: p.name as string,
      category: (p.category as string) || "",
      description: (p.description as string) || "",
      url:
        typeof p.image === "object" && p.image !== null
          ? (p.image as { url?: string }).url || "/assets/placeholder.webp"
          : "/assets/placeholder.webp",
      alt:
        (typeof p.image === "object" && p.image !== null ? (p.image as { alt?: string }).alt : "") ||
        (p.name as string),
      tech: ((p.technologies as { name: string }[] | null) || []).map((t) => t.name).slice(0, 3),
      websiteUrl: p.websiteUrl as string | undefined,
    }));
  } catch {
    return [];
  }
}

export default async function PortfolioPage() {
  const projects = await loadProjects();
  return (
    <div className="dc-page">
      <section data-par-scope className="dc-subhero" style={{ minHeight: "82vh" }}>
        <div data-par="0.18" className="dc-blob dc-blob-a" />
        <div data-par="0.26" className="dc-blob dc-blob-b" />
        <Grain id="grPfHero" opacity={0.5} blend="soft-light" freq="0.82" />
        <div className="dc-subhero-inner">
          <div data-hero-eyebrow className="dc-eyebrow"><span className="dc-eyebrow-line" /> Portfolio · geselecteerd werk</div>
          <h1 className="dc-h1" style={{ maxWidth: "15ch" }}>
            <span data-hero-line className="dc-hero-mask"><span>Werk waar we</span></span>
            <span data-hero-line className="dc-hero-mask"><span><span className="dc-orange">trots</span> op zijn.</span></span>
          </h1>
          <p data-hero-sub className="dc-lead" style={{ margin: 0, maxWidth: "52ch" }}>Van interieurstudio tot eventplatform — elk project op maat gebouwd, met oog voor snelheid, detail en het verhaal van de klant.</p>
        </div>
      </section>

      <section className="dc-sec-light">
        <div className="dc-wrap dc-pf-list">
          {projects.map((p, i) => (
            <div key={p.id} data-par-scope className={`dc-pf-item${i % 2 === 1 ? " is-flip" : ""}`}>
              <div data-clip className="dc-pf-img">
                <img src={p.url} loading="lazy" alt={p.alt} />
              </div>
              <div className="dc-pf-copy">
                <div className="dc-project-meta">
                  <span className="dc-orange dc-project-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="dc-project-cat">{p.category}</span>
                </div>
                <h2 className="dc-pf-t">{p.name}</h2>
                <p className="dc-pf-d">{p.description}</p>
                {p.tech.length > 0 && (
                  <div className="dc-chip-tags" style={{ marginBottom: p.websiteUrl ? "20px" : 0 }}>
                    {p.tech.map((t) => <span key={t}>{t}</span>)}
                  </div>
                )}
                {p.websiteUrl && (
                  <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer" className="dc-btn dc-btn-ghost" style={{ marginTop: "4px" }}>
                    Bezoek site <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="dc-cta-band">
        <div className="dc-cta-glow" />
        <Grain id="grPfCta" opacity={0.4} blend="overlay" />
        <div className="dc-cta-band-inner">
          <div data-reveal className="dc-kicker dc-kicker-sage" style={{ marginBottom: "28px" }}>Jouw project hierna?</div>
          <h2 data-reveal className="dc-cta-title">Laten we iets<br />moois bouwen.</h2>
          <p data-reveal className="dc-cta-p">Vertel ons over je idee. Je krijgt een helder plan met vaste prijzen — geen verrassingen.</p>
          <Link data-reveal href="/contact" className="dc-btn dc-btn-primary dc-cta-btn">Start je project <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}
