import type { Metadata } from "next";
import Link from "next/link";
import Grain from "@/components/site/Grain";
import Faq from "@/components/site/Faq";
import PricingConfigurator from "./PricingConfigurator";
import "../home.css";
import "../sub.css";

export const metadata: Metadata = {
  title: "Prijzen — stel je website zelf samen | Devriese Software",
  description:
    "Bouw je eigen pakket met de configurator en zie meteen wat het kost. Websites, webshops, modules, SEO en onderhoud — transparante richtprijzen, excl. 21% btw.",
  alternates: { canonical: "https://devriesesoftware.be/pricing" },
};

const FAQ = [
  { q: "Hoe werkt de configurator precies?", a: "Je kiest een basispakket en vinkt de modules aan die je nodig hebt. Het totaal rechts wordt meteen bijgewerkt, zodat je altijd weet waar je aan toe bent. De prijs is een richtprijs — na een kort gesprek bevestig ik alles in een offerte op maat." },
  { q: "Wat is het Programmatic SEO-pakket?", a: 'Daarmee maak ik in één keer 200 of meer landingspagina\'s aan, opgebouwd uit combinaties van je diensten en regio\'s (bv. "webshop laten maken in Brugge"). Elke pagina is uniek en geoptimaliseerd, waardoor je in veel meer zoekopdrachten verschijnt. Ideaal voor lokale vindbaarheid.' },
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
            <span data-hero-line className="dc-hero-mask"><span>Stel je website</span></span>
            <span data-hero-line className="dc-hero-mask"><span>zelf <span className="dc-orange">samen.</span></span></span>
          </h1>
          <p data-hero-sub className="dc-lead" style={{ margin: 0, maxWidth: "56ch" }}>Bouw je eigen pakket met de configurator en zie meteen wat het kost. Alle prijzen zijn een richtprijs, exclusief 21% btw.</p>
        </div>
      </section>

      <section style={{ background: "#f4efea", padding: "clamp(20px,3vw,40px) clamp(20px,4vw,52px) clamp(70px,10vh,120px)" }}>
        <PricingConfigurator />
      </section>

      {/* Maatwerk */}
      <section className="dc-sec-dark">
        <Grain id="grMw" opacity={0.38} blend="overlay" />
        <div className="dc-wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(36px,5vw,64px)", alignItems: "center" }}>
          <div data-reveal>
            <div className="dc-kicker dc-kicker-sage" style={{ marginBottom: "22px" }}>Maatwerk &amp; enterprise</div>
            <h2 className="dc-h2-light" style={{ fontSize: "clamp(32px,4.4vw,54px)" }}>Groeit je idee voorbij de configurator?</h2>
            <p style={{ fontSize: "17px", lineHeight: 1.7, color: "rgba(244,248,245,0.74)", margin: "0 0 28px", maxWidth: "48ch" }}>Complexe webapplicaties, meerdere merken of een geavanceerde data-architectuur — ik bouw schaalbare oplossingen die klaar zijn voor de toekomst, met headless architectuur en complexe integraties (ERP, CRM, API&apos;s).</p>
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
