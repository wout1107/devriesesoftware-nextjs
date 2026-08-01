/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Grain from "@/components/site/Grain";
import ContactForm from "./ContactForm";
import "../home.css";
import "../sub.css";

export const metadata: Metadata = {
  title: "Contact — laten we je project bespreken | Devriese Software",
  description:
    "Een digitaliseringstraject, een Odoo-vraag of een website — neem contact op met Devriese Software. Antwoord binnen 24 uur, altijd vrijblijvend.",
  alternates: { canonical: "https://devriesesoftware.be/contact" },
};

const BENEFITS = [
  { tag: "24u", t: "Snelle reactie", p: "Antwoord binnen 24 uur" },
  { dot: true, t: "Eén aanspreekpunt", p: "Een team van 5 erachter" },
  { sq: true, t: "Vrijblijvend", p: "Gratis advies, geen verplichtingen" },
];

export default function ContactPage() {
  return (
    <div className="dc-page">
      <section data-par-scope className="dc-subhero" style={{ minHeight: "auto" }}>
        <div data-par="0.18" className="dc-blob dc-blob-a" />
        <div data-par="0.26" className="dc-blob dc-blob-b" />
        <Grain id="grContactHero" opacity={0.5} blend="soft-light" freq="0.82" />
        <div className="dc-subhero-inner" style={{ paddingBottom: "40px" }}>
          <div data-hero-eyebrow className="dc-eyebrow"><span className="dc-eyebrow-line" /> Contact</div>
          <h1 className="dc-h1">
            <span data-hero-line className="dc-hero-mask"><span>Laten we je project</span></span>
            <span data-hero-line className="dc-hero-mask"><span><span className="dc-orange">bespreken.</span></span></span>
          </h1>
          <p data-hero-sub className="dc-lead" style={{ margin: 0, maxWidth: "58ch" }}>Een proces dat beter kan, een Odoo-vraag of gewoon een website — we helpen je graag verder. Antwoord binnen 24 uur, altijd vrijblijvend.</p>
        </div>
      </section>

      <section style={{ background: "#f4efea", padding: "8px clamp(20px,4vw,52px) clamp(20px,3vw,32px)" }}>
        <div data-reveal className="dc-benefits">
          {BENEFITS.map((b) => (
            <div key={b.t} className="dc-benefit" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(255,107,0,0.12)", color: "#ff6b00", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "var(--font-heading), Poppins, sans-serif", fontWeight: 800, fontSize: "18px" }}>
                {b.tag ? b.tag : <span style={{ width: "14px", height: "14px", borderRadius: b.dot ? "50%" : "4px", background: "#ff6b00", display: "block" }} />}
              </div>
              <div>
                <div className="dc-benefit-t">{b.t}</div>
                <div className="dc-benefit-p">{b.p}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#f4efea", padding: "clamp(40px,6vw,64px) clamp(20px,4vw,52px) clamp(80px,12vh,140px)" }}>
        <div className="dc-contact-grid">
          <div data-reveal>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "34px" }}>
              <div style={{ width: "58px", height: "58px", borderRadius: "15px", overflow: "hidden", background: "#424633", flexShrink: 0 }}>
                <img src="/assets/ds-chip-olive.png" alt="Devriese Software" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-heading), Poppins, sans-serif", fontWeight: 700, fontSize: "20px", color: "#2e3126" }}>Wout Devriese</div>
                <div style={{ fontSize: "14px", color: "#ff6b00", fontWeight: 600, marginTop: "2px" }}>Founder &amp; Lead Developer</div>
              </div>
            </div>
            <div className="dc-contact-info">
              <a href="mailto:info@devriesesoftware.be" className="dc-cinfo-row" style={{ borderTop: "1px solid #d6d0c4", paddingTop: "18px" }}>
                <span style={{ minWidth: "100px", fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a8c80", fontWeight: 600, paddingTop: "3px" }}>E-mail</span>
                <span style={{ fontFamily: "var(--font-heading), Poppins, sans-serif", fontWeight: 600, fontSize: "17px", color: "#2e3126" }}>info@devriesesoftware.be</span>
              </a>
              <a href="tel:+32498525482" className="dc-cinfo-row" style={{ borderTop: "1px solid #d6d0c4", paddingTop: "18px" }}>
                <span style={{ minWidth: "100px", fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a8c80", fontWeight: 600, paddingTop: "3px" }}>Telefoon</span>
                <span style={{ fontFamily: "var(--font-heading), Poppins, sans-serif", fontWeight: 600, fontSize: "17px", color: "#2e3126" }}>+32 498 52 54 82</span>
              </a>
              <div className="dc-cinfo-row" style={{ borderTop: "1px solid #d6d0c4", paddingTop: "18px" }}>
                <span style={{ minWidth: "100px", fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a8c80", fontWeight: 600, paddingTop: "3px" }}>Adres</span>
                <span style={{ fontSize: "16px", lineHeight: 1.6, color: "#46504a" }}>Vinktse Binnenweg 3<br />8700 Kanegem (Tielt)<br />België</span>
              </div>
              <div className="dc-cinfo-row" style={{ borderTop: "1px solid #d6d0c4", borderBottom: "1px solid #d6d0c4", padding: "18px 0" }}>
                <span style={{ minWidth: "100px", fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a8c80", fontWeight: 600, paddingTop: "3px" }}>Beschikbaar</span>
                <span style={{ fontSize: "16px", lineHeight: 1.7, color: "#46504a" }}>Ma–Vr · 09:00 – 18:00<br /><span style={{ color: "#8a8c80" }}>Weekend op afspraak</span></span>
              </div>
            </div>
          </div>

          <div data-reveal>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
