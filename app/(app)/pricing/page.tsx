import type { Metadata } from "next";
import Link from "next/link";
import Grain from "@/components/site/Grain";
import Faq from "@/components/site/Faq";
import PricingConfigurator from "./PricingConfigurator";
import "../home.css";
import "../sub.css";

export const metadata: Metadata = {
  title: "Prijzen — Odoo, automatisatie & websites | Devriese Software",
  description:
    "Transparante richtprijzen voor digitalisering, automatisatie, Odoo, software op maat, security en hosting — plus een configurator voor websites en webshops.",
  alternates: { canonical: "https://devriesesoftware.be/pricing" },
};

const CORE_PRICING = [
  {
    t: "Digitalisering",
    price: "vanaf €4.000",
    unit: "per fase",
    p: "Procesanalyse, digitaliseringsplan en de invoering van een eerste proces (bv. offertes en facturatie).",
    f: ["Procesanalyse op de werkvloer", "Gefaseerd plan met vaste prijs", "Datamigratie & validatie", "Opleiding per rol"],
    href: "/digitalisering",
  },
  {
    t: "Procesautomatisering",
    price: "€800 – €10.000",
    unit: "per flow",
    p: "Van één koppeling tussen twee systemen tot een volledig geautomatiseerde order-to-cash keten.",
    f: ["Terugverdientijd vooraf berekend", "API-koppelingen & webhooks", "Automatische documenten", "Logging en foutmeldingen"],
    href: "/procesautomatisering",
  },
  {
    t: "Odoo ERP",
    price: "vanaf €3.500",
    unit: "implementatie",
    p: "Basisimplementatie met CRM, verkoop en facturatie. Maatwerk modules vanaf €500, ruimere trajecten in fases.",
    f: ["Configuratie & datamigratie", "Belgische BTW en boekhouding", "Maatwerk in Python & OWL", "Opleiding en nazorg"],
    href: "/odoo-implementatie",
  },
  {
    t: "Software op maat",
    price: "vanaf €5.500",
    unit: "projectbasis",
    p: "Applicaties, portalen en dashboards die exact jouw proces volgen. Ook per uur mogelijk aan €85/uur.",
    f: ["100% op jouw workflow", "Gebruikers- en rolbeheer", "Koppelingen met bestaande systemen", "Code blijft van jou"],
    href: "/software-op-maat",
  },
  {
    t: "Cybersecurity",
    price: "€1.200 – €8.000",
    unit: "audit",
    p: "Security audit met geprioriteerde risicolijst en concrete acties. Herstel en monitoring in overleg.",
    f: ["Audit van systemen & toegangen", "MFA, patching & hardening", "Geteste backups", "Incidentplan & awareness"],
    href: "/cybersecurity",
  },
  {
    t: "Hosting & beheer",
    price: "€25 – €150",
    unit: "per maand",
    p: "Managed hosting op EU-servers, inclusief updates, SSL, dagelijkse backups en 24/7 monitoring.",
    f: ["EU-datacenters, GDPR-conform", "Updates & security inbegrepen", "Dagelijkse, geteste backups", "Odoo & applicaties mogelijk"],
    href: "/webhosting",
  },
];

const FAQ = [
  { q: "Waarom staat digitalisatie niet in de configurator?", a: "Omdat de prijs van een digitaliserings- of automatiseringstraject volledig afhangt van je processen. Daarvoor starten we met een analyse en krijg je een gefaseerd voorstel met een vaste prijs per fase. De configurator hierboven is bedoeld voor websites en webshops, waar de scope wél op voorhand vast te leggen is." },
  { q: "Hoe werkt de configurator precies?", a: "Je kiest een basispakket en vinkt de modules aan die je nodig hebt. Het totaal rechts wordt meteen bijgewerkt, zodat je altijd weet waar je aan toe bent. De prijs is een richtprijs — na een kort gesprek bevestigen we alles in een offerte op maat." },
  { q: "Wat is het Programmatic SEO-pakket?", a: 'Daarmee maken we in één keer 200 of meer landingspagina\'s aan, opgebouwd uit combinaties van je diensten en regio\'s (bv. "webshop laten maken in Brugge"). Elke pagina is uniek en geoptimaliseerd, waardoor je in veel meer zoekopdrachten verschijnt. Ideaal voor lokale vindbaarheid.' },
  { q: "Zijn de prijzen inclusief btw?", a: "Nee, alle prijzen zijn exclusief 21% btw. De eenmalige bouwprijs betaal je bij oplevering, het onderhoud is een maandelijks bedrag." },
  { q: "Kan ik later modules toevoegen?", a: "Zeker. De website wordt modulair gebouwd, dus je kan altijd later extra functionaliteiten of pagina's toevoegen." },
  { q: "Krijg ik eigendom van de broncode?", a: "Ja, na volledige betaling krijg je de volledige eigendom van alle broncode en bestanden van je website." },
];

export default function PricingPage() {
  return (
    <div className="dc-page">
      <section data-par-scope className="dc-subhero" style={{ minHeight: "auto" }}>
        <div data-par="0.18" className="dc-blob dc-blob-a" />
        <div data-par="0.26" className="dc-blob dc-blob-b" />
        <Grain id="grPriceHero" opacity={0.5} blend="soft-light" freq="0.82" />
        <div className="dc-subhero-inner" style={{ paddingBottom: "40px" }}>
          <div data-hero-eyebrow className="dc-eyebrow"><span className="dc-eyebrow-line" /> Prijzen</div>
          <h1 className="dc-h1">
            <span data-hero-line className="dc-hero-mask"><span>Transparante prijzen,</span></span>
            <span data-hero-line className="dc-hero-mask"><span>geen <span className="dc-orange">verrassingen.</span></span></span>
          </h1>
          <p data-hero-sub className="dc-lead" style={{ margin: 0, maxWidth: "58ch" }}>Richtprijzen voor onze kerndiensten, plus een configurator voor websites en webshops. Alle bedragen zijn exclusief 21% btw.</p>
        </div>
      </section>

      {/* Kerndiensten — richtprijzen */}
      <section className="dc-sec-light">
        <div className="dc-wrap">
          <div data-reveal style={{ marginBottom: "clamp(36px,5vw,56px)", maxWidth: "62ch" }}>
            <div className="dc-kicker dc-kicker-orange" style={{ marginBottom: "18px" }}>Digitalisatie &amp; automatisatie</div>
            <h2 className="dc-h2-dark">Wat kost het om je processen aan te pakken?</h2>
            <p style={{ fontSize: "17.5px", lineHeight: 1.7, color: "#5a6358", margin: "20px 0 0" }}>
              Elk traject start met een analyse, want de prijs hangt af van je processen — niet van een pakketkeuze.
              Onderstaande bedragen zijn de richtprijzen waarmee vergelijkbare KMO&apos;s bij ons starten. Je krijgt
              altijd een gefaseerd voorstel met een vaste prijs per fase.
            </p>
          </div>
          <div className="dc-price-grid">
            {CORE_PRICING.map((s) => (
              <div key={s.t} data-reveal className="dc-price-card">
                <h3 className="dc-price-t">{s.t}</h3>
                <div className="dc-price-amount">{s.price}</div>
                <div className="dc-price-unit">{s.unit}</div>
                <p className="dc-price-p">{s.p}</p>
                <div className="dc-srow-feats" style={{ gridTemplateColumns: "1fr" }}>
                  {s.f.map((f) => <div key={f} className="dc-feat"><span>✓</span> {f}</div>)}
                </div>
                <Link href={s.href} className="dc-srow-link">
                  Meer info <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Website-configurator */}
      <section style={{ background: "#f4efea", padding: "clamp(48px,7vw,88px) clamp(20px,4vw,52px) clamp(70px,10vh,120px)" }}>
        <div className="dc-wrap" style={{ marginBottom: "clamp(32px,4vw,48px)", maxWidth: "62ch" }}>
          <div data-reveal className="dc-kicker dc-kicker-orange" style={{ marginBottom: "18px" }}>Websites &amp; webshops</div>
          <h2 data-reveal className="dc-h2-dark">Stel je website zelf samen.</h2>
          <p data-reveal style={{ fontSize: "17.5px", lineHeight: 1.7, color: "#5a6358", margin: "20px 0 0" }}>
            Voor websites en webshops ligt de scope wél op voorhand vast. Bouw je pakket samen en zie meteen wat het kost.
          </p>
        </div>
        <PricingConfigurator />
      </section>

      {/* Maatwerk */}
      <section className="dc-sec-dark">
        <Grain id="grMw" opacity={0.38} blend="overlay" />
        <div className="dc-wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(36px,5vw,64px)", alignItems: "center" }}>
          <div data-reveal>
            <div className="dc-kicker dc-kicker-sage" style={{ marginBottom: "22px" }}>Maatwerk &amp; enterprise</div>
            <h2 className="dc-h2-light" style={{ fontSize: "clamp(32px,4.4vw,54px)" }}>Groeit je idee voorbij de configurator?</h2>
            <p style={{ fontSize: "17px", lineHeight: 1.7, color: "rgba(244,248,245,0.74)", margin: "0 0 28px", maxWidth: "48ch" }}>Complexe bedrijfsapplicaties, meerdere vestigingen of een geavanceerde data-architectuur — met vijf specialisten bouwen we schaalbare oplossingen die klaar zijn voor de toekomst, inclusief zware integraties (ERP, CRM, API&apos;s) en de infrastructuur eronder.</p>
            <Link href="/contact" className="dc-btn dc-btn-primary">Vraag offerte aan <span aria-hidden="true">→</span></Link>
          </div>
          <div data-reveal className="dc-card-dark" style={{ padding: "34px 32px" }}>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "24px", alignItems: "center" }}>
              <div><div style={{ fontSize: "13px", color: "rgba(244,248,245,0.6)", marginBottom: "6px" }}>Projectbasis</div><div style={{ fontFamily: "var(--font-heading), Poppins, sans-serif", fontWeight: 800, fontSize: "30px", color: "#fff" }}>vanaf €5.500</div></div>
              <div style={{ width: "1px", alignSelf: "stretch", background: "rgba(244,248,245,0.16)" }} />
              <div><div style={{ fontSize: "13px", color: "rgba(244,248,245,0.6)", marginBottom: "6px" }}>Uurtarief</div><div style={{ fontFamily: "var(--font-heading), Poppins, sans-serif", fontWeight: 800, fontSize: "30px", color: "#fff" }}>€85<span style={{ fontSize: "15px", color: "rgba(244,248,245,0.6)" }}>/uur</span></div></div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 16px", background: "rgba(255,107,0,0.1)", border: "1px solid rgba(255,107,0,0.3)", borderRadius: "12px", fontSize: "14.5px", color: "#f4f8f5" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ff6b00", flexShrink: 0 }} /> Hosting &amp; security: €55 – €85 / maand
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="dc-sec-light">
        <div className="dc-wrap" style={{ maxWidth: "880px" }}>
          <div data-reveal style={{ marginBottom: "clamp(36px,5vw,56px)" }}>
            <div className="dc-kicker dc-kicker-orange" style={{ marginBottom: "18px" }}>Veelgestelde vragen</div>
            <h2 className="dc-h2-dark">Goed om te weten.</h2>
          </div>
          <div data-reveal>
            <Faq items={FAQ} />
          </div>
        </div>
      </section>
    </div>
  );
}
