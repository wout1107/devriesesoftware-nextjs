import type { Metadata } from "next";
import Link from "next/link";
import Grain from "@/components/site/Grain";
import "../home.css";
import "../sub.css";

export const metadata: Metadata = {
  title: "Diensten — websites, webshops, apps, Odoo & software op maat | Devriese Software",
  description:
    "Eén partner voor je volledige digitale aanwezigheid: websites, webshops, mobile apps, web applicaties, Odoo development, onderhoud en digitaal advies. Van idee tot live.",
  alternates: { canonical: "https://devriesesoftware.be/services" },
};

const SERVICES = [
  { n: "01", t: "Websites", p: "Professionele websites die je bedrijf online laten stralen — snel, vindbaar en eenvoudig te beheren.", f: ["Responsive op elk toestel", "Vindbaar in Google (SEO)", "Razendsnelle laadtijden", "Eenvoudig te onderhouden"] },
  { n: "02", t: "Webshops", p: "Online verkopen? Wij bouwen een webshop die converteert — met betaling, productbeheer en automatische facturen.", f: ["Volledig betaalsysteem", "Productbeheer", "Automatische facturen", "Mobiel-vriendelijk"] },
  { n: "03", t: "Odoo development", p: "Odoo ERP dat werkt zoals jouw bedrijf werkt — van implementatie en configuratie tot maatwerk modules en integraties.", f: ["Implementatie & configuratie", "Maatwerk modules (Python & OWL)", "API-koppelingen & migraties", "Opleiding & support"] },
  { n: "04", t: "Mobile apps", p: "Apps voor iPhone en Android die je klanten elke dag gebruiken — met push, offline gebruik en publicatie in de stores.", f: ["iOS & Android", "Push notificaties", "Offline functionaliteit", "App Store publicatie"] },
  { n: "05", t: "Web applicaties", p: "Maatwerk systemen die je bedrijfsprocessen automatiseren — met gebruikersbeheer, rapportages en koppelingen.", f: ["Procesautomatisering", "Gebruikersbeheer", "Rapportages & analytics", "API-koppelingen"] },
  { n: "06", t: "Onderhoud & support", p: "Zorgeloos digitaal: wij houden alles up-to-date, veilig en snel — met monitoring, backups en support wanneer je het nodig hebt.", f: ["Updates & beveiliging", "Backups", "Performance monitoring", "Technische support"] },
  { n: "07", t: "Digitaal advies", p: "Niet zeker wat je nodig hebt? Wij denken mee — van haalbaarheid en strategie tot een concrete roadmap.", f: ["Gratis adviesgesprek", "Haalbaarheidsstudie", "Strategisch plan", "Implementatie-roadmap"] },
];

const PROCESS = [
  { n: "1", t: "Kennismaking", p: "We bespreken je wensen, doelen en budget in een vrijblijvend gesprek." },
  { n: "2", t: "Plan & offerte", p: "Een duidelijk plan met vaste prijzen — geen verrassingen achteraf." },
  { n: "3", t: "Ontwerp", p: "Een design dat perfect bij je merk en doelgroep past." },
  { n: "4", t: "Bouwen", p: "Je project wordt gebouwd met de nieuwste, betrouwbare technologie." },
  { n: "5", t: "Testen", p: "Uitgebreide tests zorgen dat alles vlekkeloos werkt." },
  { n: "6", t: "Live!", p: "Je project gaat live, met een vlotte overdracht en nazorg.", accent: true },
];

export default function ServicesPage() {
  return (
    <div className="dc-page">
      <section data-par-scope className="dc-subhero" style={{ minHeight: "88vh" }}>
        <div data-par="0.18" className="dc-blob dc-blob-a" />
        <div data-par="0.26" className="dc-blob dc-blob-b" />
        <Grain id="grSvcHero" opacity={0.5} blend="soft-light" freq="0.82" />
        <div className="dc-subhero-inner">
          <div data-hero-eyebrow className="dc-eyebrow"><span className="dc-eyebrow-line" /> Onze diensten</div>
          <h1 className="dc-h1">
            <span data-hero-line className="dc-hero-mask"><span>Van idee tot live —</span></span>
            <span data-hero-line className="dc-hero-mask"><span>alles <span className="dc-orange">in eigen hand.</span></span></span>
          </h1>
          <p data-hero-sub className="dc-lead">Eén partner voor je volledige digitale aanwezigheid. Van een snelle website tot maatwerk software — doordacht gebouwd en gemaakt om mee te groeien.</p>
          <div data-hero-cta className="dc-hero-cta">
            <Link href="/contact" className="dc-btn dc-btn-primary">Plan een gesprek <span aria-hidden="true">→</span></Link>
            <Link href="/portfolio" className="dc-btn dc-btn-ghost">Bekijk werk</Link>
          </div>
        </div>
      </section>

      <section className="dc-sec-light">
        <div className="dc-wrap">
          {SERVICES.map((s) => (
            <div key={s.n} data-reveal className="dc-srow">
              <div>
                <div className="dc-srow-n">{s.n}</div>
                <h2 className="dc-srow-t">{s.t}</h2>
              </div>
              <div>
                <p className="dc-srow-p">{s.p}</p>
                <div className="dc-srow-feats">
                  {s.f.map((f) => <div key={f} className="dc-feat"><span>✓</span> {f}</div>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="dc-sec-dark">
        <div className="dc-dotgrid" />
        <Grain id="grProc" opacity={0.38} blend="overlay" />
        <div className="dc-wrap">
          <div data-reveal className="dc-sec-head-center">
            <div className="dc-kicker dc-kicker-sage" style={{ marginBottom: "22px" }}>Hoe wij werken</div>
            <h2 className="dc-h2-light">Eén helder proces,<br />van gesprek tot lancering.</h2>
          </div>
          <div className="dc-grid-cards">
            {PROCESS.map((p) => (
              <div key={p.n} data-reveal className={`dc-card-dark${p.accent ? " is-accent" : ""}`}>
                <div className="dc-card-n">{p.n}</div>
                <h3 className="dc-card-t">{p.t}</h3>
                <p className="dc-card-p">{p.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dc-cta-band">
        <div className="dc-cta-glow" />
        <Grain id="grSvcCta" opacity={0.4} blend="overlay" />
        <div className="dc-cta-band-inner">
          <div data-reveal className="dc-kicker dc-kicker-sage" style={{ marginBottom: "28px" }}>Klaar om te starten?</div>
          <h2 data-reveal className="dc-cta-title">Laten we iets<br />moois bouwen.</h2>
          <p data-reveal className="dc-cta-p">Vertel ons over je idee. Je krijgt een helder plan met vaste prijzen — geen verrassingen.</p>
          <Link data-reveal href="/contact" className="dc-btn dc-btn-primary dc-cta-btn">Start je project <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}
