"use client";

import { useState } from "react";

const FORMSPREE = "https://formspree.io/f/mrblnzqn";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("err");
      }
    } catch {
      setStatus("err");
    }
  }

  return (
    <form className="dc-form" onSubmit={onSubmit}>
      <h2>Vertel ons over je project</h2>
      <p className="dc-form-sub">Vul het formulier in en we nemen zo snel mogelijk contact met je op.</p>

      <div className="dc-field dc-row2">
        <div className="dc-field" style={{ margin: 0 }}>
          <label htmlFor="voornaam">Voornaam *</label>
          <input className="dc-input" id="voornaam" type="text" name="voornaam" required placeholder="Je voornaam" />
        </div>
        <div className="dc-field" style={{ margin: 0 }}>
          <label htmlFor="achternaam">Achternaam *</label>
          <input className="dc-input" id="achternaam" type="text" name="achternaam" required placeholder="Je achternaam" />
        </div>
      </div>

      <div className="dc-field dc-row2">
        <div className="dc-field" style={{ margin: 0 }}>
          <label htmlFor="email">E-mailadres *</label>
          <input className="dc-input" id="email" type="email" name="email" required placeholder="jouw@email.be" />
        </div>
        <div className="dc-field" style={{ margin: 0 }}>
          <label htmlFor="telefoon">Telefoon</label>
          <input className="dc-input" id="telefoon" type="tel" name="telefoon" placeholder="+32 ..." />
        </div>
      </div>

      <div className="dc-field">
        <label htmlFor="bedrijf">Bedrijfsnaam</label>
        <input className="dc-input" id="bedrijf" type="text" name="bedrijf" placeholder="Optioneel" />
      </div>

      <div className="dc-field dc-row2">
        <div className="dc-field" style={{ margin: 0 }}>
          <label htmlFor="projecttype">Type project *</label>
          <select className="dc-select" id="projecttype" name="projecttype" required defaultValue="">
            <option value="" disabled>Selecteer een optie</option>
            <option value="digitalisering">Digitalisering van processen</option>
            <option value="automatisering">Procesautomatisering / koppelingen</option>
            <option value="odoo-implementatie">Odoo implementatie</option>
            <option value="odoo-development">Odoo maatwerk</option>
            <option value="software">Software op maat</option>
            <option value="webapp">Web applicatie</option>
            <option value="cybersecurity">Cybersecurity / audit</option>
            <option value="hosting">Hosting &amp; serverbeheer</option>
            <option value="website">Website</option>
            <option value="webshop">Webshop</option>
            <option value="mobile">Mobile app</option>
            <option value="onderhoud">Onderhoud</option>
            <option value="anders">Anders</option>
          </select>
        </div>
        <div className="dc-field" style={{ margin: 0 }}>
          <label htmlFor="budget">Indicatief budget</label>
          <select className="dc-select" id="budget" name="budget" defaultValue="">
            <option value="">Selecteer budget</option>
            <option value="500-1000">€500 – €1.000</option>
            <option value="1000-2500">€1.000 – €2.500</option>
            <option value="2500-5000">€2.500 – €5.000</option>
            <option value="5000-10000">€5.000 – €10.000</option>
            <option value="10000+">€10.000+</option>
            <option value="unknown">Weet ik nog niet</option>
          </select>
        </div>
      </div>

      <div className="dc-field">
        <label htmlFor="bericht">Projectomschrijving *</label>
        <textarea className="dc-textarea" id="bericht" name="bericht" required rows={5} placeholder="Vertel ons meer over je project, doelen en wensen..." />
      </div>

      <label style={{ display: "flex", gap: "11px", alignItems: "flex-start", fontSize: "14px", lineHeight: 1.5, color: "#5a6358", cursor: "pointer", marginBottom: "4px" }}>
        <input type="checkbox" name="privacy" required style={{ marginTop: "3px", accentColor: "#ff6b00", width: "16px", height: "16px", flexShrink: 0 }} />
        Ik ga akkoord met de verwerking van mijn gegevens volgens het privacybeleid.
      </label>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true" />

      <button type="submit" className="dc-btn dc-btn-primary dc-form-btn" disabled={status === "sending"}>
        <span>{status === "sending" ? "Versturen…" : "Verstuur bericht"}</span> <span aria-hidden="true">→</span>
      </button>

      {status === "ok" && <div className="dc-form-status ok">Bedankt! Je bericht is verstuurd — we nemen binnen 24 uur contact op.</div>}
      {status === "err" && <div className="dc-form-status err">Er ging iets mis. Mail gerust rechtstreeks naar info@devriesesoftware.be.</div>}
    </form>
  );
}
