import type { Metadata } from "next";
import Link from "next/link";
import Grain from "@/components/site/Grain";
import "../home.css";
import "../sub.css";

export const metadata: Metadata = {
  title: "Diensten — automatisatie, Odoo & software | Devriese Software",
  description:
    "Eén partner voor digitalisering en automatisatie van je bedrijfsprocessen: Odoo ERP, software op maat, cybersecurity, managed hosting, websites en webshops.",
  alternates: { canonical: "https://devriesesoftware.be/services" },
};

const SERVICES = [
  { n: "01", t: "Digitalisering", p: "Van papier en Excel naar één digitaal systeem. We brengen eerst je processen in kaart, schrappen wat overbodig is en bouwen daarna pas.", f: ["Procesanalyse op de werkvloer", "Papierloze documenten & handtekeningen", "Eén bron van waarheid", "Opleiding per rol inbegrepen"], href: "/digitalisering" },
  { n: "02", t: "Procesautomatisering", p: "Elke keer dat iemand data overtypt, betaal je twee keer. Wij koppelen systemen en automatiseren workflows — met de terugverdientijd vooraf berekend.", f: ["API-koppelingen tussen systemen", "Automatische documenten & mails", "Rapporten die zichzelf versturen", "Logging en foutafhandeling"], href: "/procesautomatisering" },
  { n: "03", t: "Odoo implementatie", p: "CRM, verkoop, voorraad, facturatie en boekhouding in één ERP. Gefaseerd ingevoerd, met je data netjes gemigreerd en je team opgeleid.", f: ["Procesanalyse & configuratie", "Datamigratie met validatie", "Belgische BTW & boekhouding", "Opleiding en nazorg"], href: "/odoo-implementatie" },
  { n: "04", t: "Odoo development", p: "Maatwerk modules, koppelingen en aanpassingen in Python en OWL — netjes gebouwd zodat je Odoo upgradebaar blijft.", f: ["Maatwerk modules", "API-integraties", "Upgrade-proof code", "Overname van bestaand maatwerk"], href: "/odoo-development" },
  { n: "05", t: "Software op maat", p: "Wanneer geen enkel standaardpakket past: applicaties, portalen en dashboards die exact jouw workflow volgen. De code blijft van jou.", f: ["100% op jouw proces", "Gebruikers- en rolbeheer", "Rapportages & analytics", "Koppelingen met bestaande systemen"], href: "/software-op-maat" },
  { n: "06", t: "Cybersecurity", p: "Security audit, hardening, geteste backups en monitoring. Concrete maatregelen op maat van een KMO — NIS2- en GDPR-bewust.", f: ["Security audit met prioriteiten", "MFA, patching & hardening", "Backups die écht terugzetten", "24/7 monitoring & incidentplan"], href: "/cybersecurity" },
  { n: "07", t: "Hosting & serverbeheer", p: "Managed hosting op Europese servers. Updates, SSL, backups en monitoring nemen wij over — één partij verantwoordelijk voor code én server.", f: ["EU-datacenters, GDPR-conform", "99,9% uptime met monitoring", "Dagelijkse, geteste backups", "Odoo, webshops & applicaties"], href: "/webhosting" },
  { n: "08", t: "Websites & webshops", p: "Ook je online aanwezigheid zit bij ons goed: snelle, vindbare websites en webshops die converteren en eenvoudig te beheren zijn.", f: ["Vindbaar in Google (SEO)", "Volledig betaalsysteem", "Eigen CMS", "Razendsnelle laadtijden"], href: "/website-laten-maken" },
  { n: "09", t: "Digitaal advies", p: "Niet zeker waar te beginnen? Wij lopen je processen door en tonen waar de grootste winst zit — voor er één regel code geschreven wordt.", f: ["Gratis adviesgesprek", "Procesanalyse", "Businesscase met terugverdientijd", "Concrete roadmap"] },
];

const PROCESS = [
  { n: "1", t: "Procesanalyse", p: "We volgen je werking op de werkvloer en meten waar tijd en informatie verloren gaan." },
  { n: "2", t: "Plan & offerte", p: "Een gefaseerd plan met vaste prijzen per fase — en waar mogelijk de verwachte tijdswinst." },
  { n: "3", t: "Ontwerp", p: "We leggen processen, datastructuur en schermen vast voor er gebouwd wordt." },
  { n: "4", t: "Bouwen", p: "In korte iteraties, met werkende versies op een testomgeving die je zelf kan uitproberen." },
  { n: "5", t: "Testen & migreren", p: "Volledige tests en een gecontroleerde datamigratie met validatie door je eigen mensen." },
  { n: "6", t: "Live & opvolging", p: "Gefaseerde go-live, opleiding per rol en actieve opvolging van het resultaat.", accent: true },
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
            <span data-hero-line className="dc-hero-mask"><span>Van proces tot productie —</span></span>
            <span data-hero-line className="dc-hero-mask"><span>alles <span className="dc-orange">in eigen hand.</span></span></span>
          </h1>
          <p data-hero-sub className="dc-lead">Eén partner voor de digitalisering en automatisatie van je bedrijf. Van procesanalyse en Odoo tot software op maat, security en hosting — met een team van vijf specialisten achter één aanspreekpunt.</p>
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
                {s.href && (
                  <Link href={s.href} className="dc-srow-link">
                    Meer over {s.t.toLowerCase()} <span aria-hidden="true">→</span>
                  </Link>
                )}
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
