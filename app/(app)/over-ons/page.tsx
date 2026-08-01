/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import Grain from "@/components/site/Grain";
import "../home.css";
import "../sub.css";

export const metadata: Metadata = {
  title: "Over ons — een team van vijf | Devriese Software",
  description:
    "Devriese Software is een team van vijf specialisten in digitalisering, automatisatie, Odoo, software, security en hosting. Eén vast aanspreekpunt in Tielt.",
  alternates: { canonical: "https://devriesesoftware.be/over-ons" },
  openGraph: {
    title: "Over ons | Devriese Software",
    description: "Eén vast aanspreekpunt in België, met een team van vijf specialisten erachter.",
    url: "https://devriesesoftware.be/over-ons",
  },
};

const VALUES = [
  { t: "Eén vast aanspreekpunt", p: "Je praat altijd met dezelfde persoon, die je dossier kent. Geen wisselende accountmanagers, geen ticketnummers." },
  { t: "Capaciteit van een team", p: "Vijf specialisten met elk hun expertise. Daardoor lopen meerdere trajecten tegelijk zonder dat jouw project stilvalt." },
  { t: "Eerst het proces", p: "We digitaliseren geen chaos. Eerst begrijpen hoe je werkt, dan pas bouwen — dat scheelt vaak de helft van de kost." },
  { t: "Eerlijk & transparant", p: "Vaste prijzen per fase, open communicatie en een eerlijk advies wanneer iets niet rendeert. Ook als dat ons minder werk oplevert." },
];

const TEAM = [
  { r: "Founder & aanspreekpunt", p: "Analyse, offertes, projectleiding en de eindverantwoordelijkheid over elke oplevering.", loc: "Tielt, België" },
  { r: "ERP-ontwikkeling", p: "Odoo-implementaties, maatwerk modules in Python en OWL, datamigraties en integraties.", loc: "Ontwikkelteam" },
  { r: "Backend & integraties", p: "API-koppelingen, automatiseringsflows, databases en de services die alles verbinden.", loc: "Ontwikkelteam" },
  { r: "Frontend & applicaties", p: "Webapplicaties, portalen, dashboards en de interfaces waarmee jouw team dagelijks werkt.", loc: "Ontwikkelteam" },
  { r: "Infrastructuur & security", p: "Servers, hosting, monitoring, backups, hardening en de opvolging van incidenten.", loc: "Ontwikkelteam" },
];

const JOURNEY = [
  { n: "01", t: "Begonnen met passie voor code", p: "Wat startte als nieuwsgierigheid naar hoe software werkt, groeide uit tot een bachelor Toegepaste Informatica en een eigen zaak." },
  { n: "02", t: "Devriese Software opgericht", p: "Met de wens om bedrijven écht vooruit te helpen: kwaliteitsvol digitaal werk met een persoonlijke aanpak en eerlijke prijzen." },
  { n: "03", t: "Uitgegroeid tot een team van vijf", p: "Om grotere trajecten aan te kunnen, werken we vandaag met een vast ontwikkelteam van vijf mensen. Eén aanspreekpunt in België, de uitvoering samen." },
  { n: "04", t: "Focus op digitalisatie & automatisatie", p: "Waar we begonnen met websites, ligt de klemtoon nu op wat écht verschil maakt: processen digitaliseren, automatiseren en veilig draaiende houden." },
];

export default function AboutPage() {
  return (
    <div className="dc-page">
      <section data-par-scope className="dc-subhero" style={{ minHeight: "78vh" }}>
        <div data-par="0.18" className="dc-blob dc-blob-a" />
        <div data-par="0.26" className="dc-blob dc-blob-b" />
        <Grain id="grAboutHero" opacity={0.5} blend="soft-light" freq="0.82" />
        <div className="dc-subhero-inner">
          <div data-hero-eyebrow className="dc-eyebrow"><span className="dc-eyebrow-line" /> Over ons</div>
          <h1 className="dc-h1" style={{ maxWidth: "16ch" }}>
            <span data-hero-line className="dc-hero-mask"><span>Eén aanspreekpunt,</span></span>
            <span data-hero-line className="dc-hero-mask"><span>een team van <span className="dc-orange">vijf.</span></span></span>
          </h1>
          <p data-hero-sub className="dc-lead" style={{ maxWidth: "58ch" }}>Geen groot, anoniem bureau — wel een vast aanspreekpunt in Tielt met vijf specialisten erachter. Samen digitaliseren en automatiseren we de processen die jouw bedrijf vertragen.</p>
        </div>
      </section>

      {/* Bio */}
      <section data-par-scope className="dc-sec-light">
        <div className="dc-wrap dc-bio">
          <div data-clip className="dc-bio-img">
            <img src="/assets/wout-devriese.jpg" alt="Wout Devriese, founder van Devriese Software" />
          </div>
          <div data-reveal>
            <div className="dc-kicker dc-kicker-orange" style={{ marginBottom: "14px" }}>Aangenaam, ik ben</div>
            <h2 className="dc-bio-name">Wout Devriese</h2>
            <div className="dc-bio-role">Founder &amp; Lead Developer</div>
            <p className="dc-bio-p">Al van jongs af aan ben ik gefascineerd door technologie en hoe je met code echte problemen oplost. Die fascinatie verdiepte ik met een bachelor <strong style={{ color: "#2e3126" }}>Toegepaste Informatica</strong>, afstudeerrichting <strong style={{ color: "#2e3126" }}>Software Development</strong> aan VIVES Kortrijk — en zette ik om in mijn werk: websites, webshops en applicaties die niet alleen mooi zijn, maar vooral werken.</p>
            <p className="dc-bio-p">Wat mij drijft? De combinatie van techniek en mensen. Ik vind het geweldig om met je samen te zitten, te luisteren naar wat je echt nodig hebt, en dat te vertalen naar een oplossing die het verschil maakt. Korte lijnen, eerlijk advies en kwaliteit waar ik achter sta.</p>
            <p className="dc-bio-p">Om die kwaliteit ook bij grotere trajecten te garanderen, werk ik met een vast ontwikkelteam van vijf mensen. Jij hebt één aanspreekpunt — ik — en achter mij zit de capaciteit om ERP, backend, frontend, automatisatie en infrastructuur parallel op te nemen.</p>
            <div className="dc-stats-row">
              <div><div className="dc-stat-n">5</div><div className="dc-stat-l">Specialisten in het team</div></div>
              <div className="dc-stat-div" />
              <div><div className="dc-stat-n">100<span className="dc-orange">%</span></div><div className="dc-stat-l">Op maat gebouwd</div></div>
              <div className="dc-stat-div" />
              <div><div className="dc-stat-n">24<span className="dc-orange">u</span></div><div className="dc-stat-l">Reactietijd</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="dc-sec-cream">
        <div className="dc-wrap">
          <div data-reveal style={{ marginBottom: "clamp(40px,6vw,64px)", maxWidth: "60ch" }}>
            <div className="dc-kicker dc-kicker-orange" style={{ marginBottom: "20px" }}>Waar we voor staan</div>
            <h2 className="dc-h2-dark">Een paar principes die in elk traject terugkomen.</h2>
          </div>
          <div className="dc-vgrid" style={{ marginTop: 0 }}>
            {VALUES.map((v) => (
              <div key={v.t} data-reveal className="dc-vcard" style={{ background: "#fff" }}>
                <div style={{ width: "14px", height: "14px", borderRadius: "4px", background: "#ff6b00", marginBottom: "24px" }} />
                <h3 className="dc-vcard-t">{v.t}</h3>
                <p className="dc-vcard-p">{v.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="dc-sec-light">
        <div className="dc-wrap">
          <div data-reveal style={{ marginBottom: "clamp(40px,6vw,64px)", maxWidth: "62ch" }}>
            <div className="dc-kicker dc-kicker-orange" style={{ marginBottom: "20px" }}>Het team</div>
            <h2 className="dc-h2-dark">Vijf specialisten, één aanspreekpunt.</h2>
            <p style={{ fontSize: "18px", lineHeight: 1.7, color: "#5a6358", margin: "22px 0 0" }}>
              Devriese Software werkt met een vast ontwikkelteam van vijf mensen, elk met een eigen expertise.
              Jij hoeft die rollen niet zelf te coördineren: je hebt één contactpersoon in België die het traject
              stuurt en verantwoordelijk blijft voor het resultaat. Zo combineer je de korte lijnen van een kleine
              partner met de capaciteit om meerdere trajecten tegelijk te laten lopen.
            </p>
          </div>
          <div className="dc-vgrid" style={{ marginTop: 0 }}>
            {TEAM.map((m) => (
              <div key={m.r} data-reveal className="dc-vcard" style={{ background: "#f4efea" }}>
                <div style={{ fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9a9183", fontWeight: 700, marginBottom: "14px" }}>{m.loc}</div>
                <h3 className="dc-vcard-t">{m.r}</h3>
                <p className="dc-vcard-p">{m.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="dc-sec-dark">
        <div className="dc-dotgrid" />
        <Grain id="grJ" opacity={0.38} blend="overlay" />
        <div className="dc-wrap" style={{ maxWidth: "1000px" }}>
          <div data-reveal style={{ marginBottom: "clamp(40px,6vw,64px)" }}>
            <div className="dc-kicker dc-kicker-sage" style={{ marginBottom: "20px" }}>Ons verhaal</div>
            <h2 className="dc-h2-light">Van één developer<br />tot jouw digitale partner.</h2>
          </div>
          <div className="dc-journey">
            {JOURNEY.map((j) => (
              <div key={j.n} data-reveal className="dc-jstep">
                <div className="dc-jstep-n">{j.n}</div>
                <div>
                  <h3 className="dc-jstep-t">{j.t}</h3>
                  <p className="dc-jstep-p">{j.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="dc-sec-light" style={{ textAlign: "center" }}>
        <div className="dc-wrap" style={{ maxWidth: "1000px" }}>
          <div data-reveal className="dc-kicker dc-kicker-orange" style={{ marginBottom: "26px" }}>Klaar om samen te bouwen?</div>
          <h2 data-reveal className="dc-h2-dark" style={{ fontSize: "clamp(36px,5.4vw,72px)", margin: "0 0 26px" }}>Heb je een idee?<br />We denken graag mee.</h2>
          <p data-reveal style={{ fontSize: "18px", lineHeight: 1.6, color: "#5a6358", margin: "0 auto 40px", maxWidth: "48ch" }}>Een eerste gesprek is altijd vrijblijvend. Vertel me waar je naartoe wil.</p>
          <div data-reveal className="dc-hero-cta" style={{ justifyContent: "center" }}>
            <Link href="/contact" className="dc-btn dc-btn-primary">Neem contact op <span aria-hidden="true">→</span></Link>
            <Link href="/portfolio" className="dc-btn dc-btn-ghost">Bekijk ons werk</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
