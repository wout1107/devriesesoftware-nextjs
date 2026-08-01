/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import "./home.css";

export const metadata: Metadata = {
  title: "Devriese Software — Digitalisatie & automatisatie voor KMO's",
  description:
    "Wij digitaliseren en automatiseren bedrijfsprocessen: Odoo ERP, software op maat, hosting en cybersecurity. Team van 5 specialisten uit Tielt.",
  alternates: { canonical: "https://devriesesoftware.be" },
};

function Grain({ id, opacity, blend, freq = "0.8" }: { id: string; opacity: number; blend: string; freq?: string }) {
  return (
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, mixBlendMode: blend as React.CSSProperties["mixBlendMode"], pointerEvents: "none" }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

const SERVICES = [
  { n: "01", t: "Digitalisering", d: "Van papier en Excel naar één digitaal systeem waarin offertes, planning, dossiers en facturatie samenkomen.", f: ["Procesanalyse op de werkvloer", "Papierloos werken", "Opleiding inbegrepen"] },
  { n: "02", t: "Procesautomatisering", d: "Repetitief werk laten verdwijnen: systemen die met elkaar praten, documenten die zichzelf maken.", f: ["API-koppelingen", "Automatische documenten", "Terugverdientijd vooraf"], accent: true },
  { n: "03", t: "Odoo ERP", d: "Implementatie én maatwerk. Eén systeem voor CRM, verkoop, voorraad, facturatie en boekhouding.", f: ["Implementatie & migratie", "Maatwerk modules (Python & OWL)", "Opleiding & support"] },
  { n: "04", t: "Software op maat", d: "Wanneer geen enkel standaardpakket past: bespoke applicaties, portalen en dashboards die exact jouw proces volgen.", f: ["100% op jouw workflow", "Rapportages & analytics", "Code blijft van jou"] },
  { n: "05", t: "Cybersecurity", d: "Security audit, hardening, geteste backups en monitoring. Concrete maatregelen, geen angstverkoop.", f: ["Security audit", "MFA & hardening", "24/7 monitoring"] },
  { n: "06", t: "Hosting & beheer", d: "Managed hosting op Europese servers — updates, SSL, backups en monitoring volledig door ons beheerd.", f: ["EU-datacenters (GDPR)", "99,9% uptime", "Dagelijkse backups"] },
  { n: "07", t: "Websites & webshops", d: "Ook je online aanwezigheid zit bij ons goed: snelle, vindbare sites en webshops die converteren.", f: ["Vindbaar in Google (SEO)", "Volledig betaalsysteem", "Eenvoudig te beheren"] },
];

const PROJECTS = [
  { n: "01", cat: "Interieur · maatmeubel", t: "Devriese Fine Interiors", d: "Een verfijnde portfoliosite die het vakmanschap van maatmeubel laat spreken — rust, ruimte en sterke fotografie.", img: "/assets/devriesefineinteriors.png", tags: ["React", "Next.js", "CMS"], flip: false },
  { n: "02", cat: "Vastgoed · verhuur", t: "Villa Massignano", d: "Boekingsklare site voor een vakantievilla — sfeervolle beelden, vlotte navigatie en directe aanvragen.", img: "/assets/villamassignano.webp", tags: ["Next.js", "SEO", "Booking"], flip: true },
  { n: "03", cat: "Events · platform", t: "PlanToParty", d: "Een ticketing- en eventplatform met realtime beheer — gebouwd om te schalen tijdens piekmomenten.", img: "/assets/PlanToParty.webp", tags: ["React", "Node.js", "Ticketing"], flip: false },
  { n: "04", cat: "Ambacht · industrie", t: "Verwilst Laswerken", d: "Een krachtige bedrijfssite voor een laswerkbedrijf — robuust, helder en met een duidelijke offerte-flow.", img: "/assets/verwilstlaswerken.webp", tags: ["Next.js", "SEO", "Contactflow"], flip: true },
];

const TECH = ["Odoo", "Python", "PostgreSQL", "Node.js", "Next.js", "React", "Docker", "Linux", "Cloudflare", "TypeScript"];
const MANIFESTO = "We digitaliseren en automatiseren wat je bedrijf vertraagt, tot de techniek meewerkt in plaats van tegenwerkt.".split(" ");
const MANIFESTO_MUTED = "Geen sjablonen — enkel maatwerk.".split(" ");

export default function HomePage() {
  return (
    <div className="dc-home">
      {/* ============ HERO ============ */}
      <section id="top" data-par-scope className="dc-hero">
        <div data-par="0.18" className="dc-hero-blob dc-hero-blob-1" />
        <div data-par="0.26" className="dc-hero-blob dc-hero-blob-2" />
        <Grain id="grHero" opacity={0.5} blend="soft-light" freq="0.82" />

        <div className="dc-hero-grid">
          <div className="dc-hero-copy">
            <div data-hero-eyebrow className="dc-eyebrow">
              <span className="dc-eyebrow-line" />
              Digitalisatie &amp; automatisatie · sinds 2025
            </div>
            <h1 className="dc-hero-title">
              <span data-hero-line className="dc-hero-mask"><span>Digitaliseer en automatiseer</span></span>
              <span data-hero-line className="dc-hero-mask"><span>wat je bedrijf <span className="dc-orange">vertraagt.</span></span></span>
            </h1>
            <p data-hero-sub className="dc-hero-sub">Minder handwerk. Meer overzicht. <em>Techniek die meewerkt.</em></p>
            <div data-hero-cta className="dc-hero-cta">
              <Link href="/contact" className="dc-btn dc-btn-primary">Plan een procesanalyse <span aria-hidden="true">→</span></Link>
              <a href="#diensten" data-scrollto="#diensten" className="dc-btn dc-btn-ghost">Bekijk diensten</a>
            </div>
            <div className="dc-hero-stats">
              <div><div className="dc-stat-n">5</div><div className="dc-stat-l">specialisten in het team</div></div>
              <div className="dc-stat-div" />
              <div><div className="dc-stat-n">5.0</div><div className="dc-stat-l">Google reviews</div></div>
              <div className="dc-stat-div" />
              <div><div className="dc-stat-n">100<span className="dc-orange">%</span></div><div className="dc-stat-l">maatwerk</div></div>
            </div>
          </div>

          <div data-hero-visual className="dc-hero-visual">
            <div data-par="0.08" className="dc-hero-card">
              <Grain id="grHero2" opacity={0.35} blend="overlay" freq="0.9" />
              <img src="/assets/ds-mark-orange.png" alt="Devriese Software logo" className="dc-hero-mark" />
            </div>
            <div className="dc-float-chip dc-float-chip-1">React · Next.js</div>
            <div className="dc-float-chip dc-float-chip-2">Live in 0.42s</div>
          </div>
        </div>

        <div className="dc-scroll-cue">
          <div className="dc-scroll-bar"><div /></div>
          <span>Scroll</span>
        </div>
      </section>

      {/* ============ MANIFESTO ============ */}
      <section className="dc-manifesto">
        <div className="dc-manifesto-inner">
          <div data-reveal className="dc-kicker dc-kicker-orange">Wat ons drijft</div>
          <p data-words className="dc-manifesto-text">
            {MANIFESTO.map((w, i) => (
              <span key={`m${i}`}>{w}&nbsp;</span>
            ))}
            {MANIFESTO_MUTED.map((w, i) => (
              <span key={`mm${i}`} className="dc-words-muted">{w}&nbsp;</span>
            ))}
          </p>
        </div>
      </section>

      {/* ============ DIENSTEN (pinned horizontal) ============ */}
      <section id="diensten" data-hsection className="dc-hsection">
        <div data-hsticky className="dc-hsticky">
          <div className="dc-dotgrid" />
          <Grain id="grSvc" opacity={0.4} blend="overlay" />
          <div data-htrack className="dc-htrack">
            <div className="dc-hintro">
              <div className="dc-kicker dc-kicker-sage">Onze diensten</div>
              <h2 className="dc-h2-light">Van proces<br />tot productie.</h2>
              <p className="dc-hintro-p">Digitalisering, automatisatie, ERP, security en hosting — onder één dak. Scroll horizontaal door wat we doen.</p>
              <div className="dc-drag-hint">Sleep / scroll <span aria-hidden="true">→</span></div>
              <Link href="/services" className="dc-btn dc-btn-outline-light">Alle diensten in detail <span aria-hidden="true">→</span></Link>
            </div>

            {SERVICES.map((s) => (
              <div key={s.n} className={`dc-svc-card${s.accent ? " is-accent" : ""}`}>
                <div className="dc-svc-n">{s.n}</div>
                <h3 className="dc-svc-t">{s.t}</h3>
                <p className="dc-svc-d">{s.d}</p>
                <div className="dc-svc-f">
                  {s.f.map((f) => <div key={f}>{f}</div>)}
                </div>
              </div>
            ))}

            <div className="dc-svc-card dc-svc-card-cta">
              <div>
                <div className="dc-svc-n">08</div>
                <h3 className="dc-svc-t">Digitaal advies</h3>
                <p className="dc-svc-d">Niet zeker waar te beginnen? Wij lopen je processen door en tonen waar de grootste winst zit — voor er iets gebouwd wordt.</p>
              </div>
              <Link href="/contact" className="dc-btn dc-btn-primary dc-svc-cta-btn">Plan een gesprek <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PORTFOLIO ============ */}
      <section id="portfolio" className="dc-portfolio">
        <div className="dc-portfolio-inner">
          <div data-reveal className="dc-portfolio-head">
            <div>
              <div className="dc-kicker dc-kicker-orange">Geselecteerd werk</div>
              <h2 className="dc-h2-dark">Projecten die<br />het verschil maken.</h2>
            </div>
            <Link href="/portfolio" className="dc-btn dc-btn-ghost">Volledig portfolio <span aria-hidden="true">→</span></Link>
          </div>

          <div className="dc-projects">
            {PROJECTS.map((p) => (
              <div key={p.n} data-par-scope className={`dc-project${p.flip ? " is-flip" : ""}`}>
                <div data-clip className="dc-project-img">
                  <img src={p.img} loading="lazy" alt={p.t} />
                </div>
                <div className="dc-project-copy">
                  <div className="dc-project-meta"><span className="dc-orange dc-project-n">{p.n}</span><span className="dc-project-cat">{p.cat}</span></div>
                  <h3 className="dc-project-t">{p.t}</h3>
                  <p className="dc-project-d">{p.d}</p>
                  <div className="dc-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CAPABILITY ============ */}
      <section className="dc-capability">
        <div className="dc-dotgrid" />
        <div data-par="0.2" className="dc-cap-glow" />
        <Grain id="grCap" opacity={0.38} blend="overlay" />

        <div className="dc-cap-grid">
          <div data-reveal>
            <div className="dc-kicker dc-kicker-sage">Onder de motorkap</div>
            <h2 className="dc-h2-light">Gebouwd om te <span className="dc-orange">presteren.</span></h2>
            <p className="dc-cap-p">Moderne stack, hosting in EU-datacenters en monitoring die draait terwijl jij slaapt. Wij beheren de servers waarop we bouwen — één partij verantwoordelijk voor code én infrastructuur.</p>
            <div className="dc-cap-stats">
              <div><div className="dc-cap-n dc-orange">5</div><div className="dc-cap-l">specialisten in het team</div></div>
              <div><div className="dc-cap-n">99.9%</div><div className="dc-cap-l">uptime</div></div>
              <div><div className="dc-cap-n">24/7</div><div className="dc-cap-l">monitoring</div></div>
              <div><div className="dc-cap-n">EU</div><div className="dc-cap-l">datacenters, GDPR-proof</div></div>
            </div>
          </div>

          <div data-reveal className="dc-terminal-wrap">
            <div className="dc-terminal">
              <div className="dc-term-bar">
                <span className="dc-dot" style={{ background: "#ff6b00" }} />
                <span className="dc-dot" style={{ background: "#cbb86a" }} />
                <span className="dc-dot" style={{ background: "#9fb39a" }} />
                <span className="dc-term-path">~/devriese — automation</span>
              </div>
              <div className="dc-term-body">
                <div className="dc-term-sage"><span className="dc-orange">$</span> devriese sync --orders</div>
                <div className="dc-term-green">✓ webshop → odoo <span className="dc-term-white">142 orders</span></div>
                <div className="dc-term-green">✓ facturen gegenereerd · peppol verstuurd</div>
                <div className="dc-term-green">✓ boekhouding bijgewerkt · 0 fouten</div>
                <div className="dc-term-sage" style={{ marginTop: "8px" }}><span className="dc-orange">$</span> devriese report --saved</div>
                <div className="dc-term-white">● <span className="dc-orange">11u</span> handwerk bespaard deze maand<span className="dc-caret" /></div>
              </div>
            </div>
          </div>
        </div>

        <div className="dc-marquee">
          <div className="dc-marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="dc-marquee-group" aria-hidden={dup === 1}>
                {TECH.map((t) => <span key={t + dup}>{t}</span>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section className="dc-reviews">
        <div className="dc-reviews-inner">
          <div data-reveal className="dc-google-badge">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span>5.0 op Google · 3 reviews</span>
          </div>
          <blockquote data-reveal className="dc-quote">
            “Vanaf het begin verliep de communicatie zeer goed en werd er echt naar onze wensen geluisterd. Het resultaat is dan ook zeer geslaagd. <span className="dc-orange">Een echte aanrader!</span>”
          </blockquote>
          <div data-reveal className="dc-review-author">
            <div className="dc-avatar">W</div>
            <div><div className="dc-author-name">Wilson Vanlerberghe</div><div className="dc-author-role">Klant · vakantiewoning</div></div>
          </div>
        </div>
      </section>

      {/* ============ OVER ============ */}
      <section id="over" data-par-scope className="dc-over">
        <div className="dc-over-glow" />
        <div className="dc-over-grid">
          <div data-clip className="dc-over-img">
            <img src="/assets/wout-devriese.jpg" loading="lazy" alt="Wout Devriese" />
          </div>
          <div data-reveal>
            <div className="dc-kicker dc-kicker-sage">Over Devriese Software</div>
            <h2 className="dc-h2-light">Eén aanspreekpunt,<br />een team van vijf.</h2>
            <p className="dc-over-p">Je praat altijd met Wout Devriese, founder en je vaste contactpersoon in België. Achter hem staat een vast ontwikkelteam van vijf mensen — samen goed voor ERP, backend, frontend, automatisatie en infrastructuur.</p>
            <p className="dc-over-p">Dat betekent capaciteit zonder de ruis van een groot bureau: meerdere trajecten tegelijk, korte lijnen, eerlijke prijzen en techniek die jaren meegaat.</p>
            <Link href="/over-ons" className="dc-btn dc-btn-outline-light" style={{ marginTop: "10px" }}>Meer over ons <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section id="contact" className="dc-cta">
        <div className="dc-cta-glow" />
        <Grain id="grCta" opacity={0.4} blend="overlay" />
        <div className="dc-cta-inner">
          <div data-reveal className="dc-kicker dc-kicker-sage">Klaar om te starten?</div>
          <h2 data-reveal className="dc-cta-title">Laten we iets<br />moois bouwen.</h2>
          <p data-reveal className="dc-cta-p">Vertel ons over je idee. Je krijgt een helder plan met vaste prijzen — geen verrassingen.</p>
          <Link data-reveal href="/contact" className="dc-btn dc-btn-primary dc-cta-btn">Start je project <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}
