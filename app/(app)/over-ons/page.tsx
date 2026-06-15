/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import Grain from "@/components/site/Grain";
import "../home.css";
import "../sub.css";

export const metadata: Metadata = {
  title: "Over ons — de mens achter de code | Devriese Software",
  description:
    "Achter Devriese Software staat Wout Devriese, developer met een passie voor het web. Persoonlijk contact, werk op maat en eerlijke prijzen — van A tot Z.",
  alternates: { canonical: "https://devriesesoftware.be/over-ons" },
  openGraph: {
    title: "Over ons | Devriese Software",
    description: "De mens achter de code — Wout Devriese, founder & lead developer.",
    url: "https://devriesesoftware.be/over-ons",
  },
};

const VALUES = [
  { t: "Persoonlijk contact", p: "Je praat altijd rechtstreeks met de developer. Geen tussenpersonen, korte lijnen en snelle antwoorden." },
  { t: "Werk op maat", p: "Geen standaard templates. Elke website en applicatie wordt afgestemd op jouw bedrijf en doelen." },
  { t: "Eerlijk & transparant", p: "Duidelijke prijzen en open communicatie. Je weet altijd waar je aan toe bent, zonder verrassingen." },
  { t: "Moderne technologie", p: "Snel, veilig en toekomstbestendig. Ik bouw met React, Next.js en de nieuwste tools van het web." },
];

const JOURNEY = [
  { n: "01", t: "Begonnen met passie voor code", p: "Wat startte als nieuwsgierigheid naar hoe websites werken, groeide uit tot een echte passie voor software-ontwikkeling." },
  { n: "02", t: "Devriese Software opgericht", p: "Met de wens om bedrijven écht te helpen online, startte ik Devriese Software: kwaliteitsvol digitaal werk met een persoonlijke aanpak." },
  { n: "03", t: "Bouwen aan jouw succes", p: "Vandaag help ik ondernemers en bedrijven met websites, webshops en applicaties die er niet alleen mooi uitzien, maar ook resultaat opleveren." },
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
          <h1 className="dc-h1" style={{ maxWidth: "15ch" }}>
            <span data-hero-line className="dc-hero-mask"><span>De mens achter</span></span>
            <span data-hero-line className="dc-hero-mask"><span>de <span className="dc-orange">code.</span></span></span>
          </h1>
          <p data-hero-sub className="dc-lead" style={{ maxWidth: "56ch" }}>Geen groot, anoniem bureau, maar één developer met een passie voor het web. Ik help ondernemers en bedrijven aan een sterke online aanwezigheid — persoonlijk, van A tot Z.</p>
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
            <div className="dc-stats-row">
              <div><div className="dc-stat-n">3<span className="dc-orange">+</span></div><div className="dc-stat-l">Jaar ervaring</div></div>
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
            <div className="dc-kicker dc-kicker-orange" style={{ marginBottom: "20px" }}>Waar ik voor sta</div>
            <h2 className="dc-h2-dark">Een paar principes die in elk project terugkomen.</h2>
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

      {/* Journey */}
      <section className="dc-sec-dark">
        <div className="dc-dotgrid" />
        <Grain id="grJ" opacity={0.38} blend="overlay" />
        <div className="dc-wrap" style={{ maxWidth: "1000px" }}>
          <div data-reveal style={{ marginBottom: "clamp(40px,6vw,64px)" }}>
            <div className="dc-kicker dc-kicker-sage" style={{ marginBottom: "20px" }}>Mijn verhaal</div>
            <h2 className="dc-h2-light">Van nieuwsgierige beginner<br />tot jouw digitale partner.</h2>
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
          <h2 data-reveal className="dc-h2-dark" style={{ fontSize: "clamp(36px,5.4vw,72px)", margin: "0 0 26px" }}>Heb je een idee?<br />Ik denk graag mee.</h2>
          <p data-reveal style={{ fontSize: "18px", lineHeight: 1.6, color: "#5a6358", margin: "0 auto 40px", maxWidth: "48ch" }}>Een eerste gesprek is altijd vrijblijvend. Vertel me waar je naartoe wil.</p>
          <div data-reveal className="dc-hero-cta" style={{ justifyContent: "center" }}>
            <Link href="/contact" className="dc-btn dc-btn-primary">Neem contact op <span aria-hidden="true">→</span></Link>
            <Link href="/portfolio" className="dc-btn dc-btn-ghost">Bekijk mijn werk</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
