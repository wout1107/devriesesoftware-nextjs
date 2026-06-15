"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const BASES = [
  { id: "onepager", label: "Onepager", price: 950, d: "Eén krachtige pagina waarop alles samenkomt. Snel professioneel online." },
  { id: "multi", label: "Meerdere pagina's", price: 1850, d: "Tot 4 pagina's (home, over, diensten, contact). De meest gekozen basis.", badge: "Meest gekozen" },
  { id: "pro", label: "Uitgebreide website", price: 2400, d: "Tot 10 pagina's met geavanceerde structuur, klaar om mee te groeien." },
];

const MODULE_GROUPS = [
  {
    title: "Content & beheer",
    mods: [
      { id: "cms", label: "Eigen CMS", price: 450, d: "Zelf teksten en foto's aanpassen, zonder technische kennis." },
      { id: "blog", label: "Blog / nieuws module", price: 250, d: "Deel updates en versterk meteen je SEO." },
    ],
  },
  {
    title: "Functionaliteit",
    mods: [
      { id: "forms", label: "Geavanceerd formulier", price: 200, d: "Meerstaps of met bijlagen en automatische mails." },
      { id: "booking", label: "Reservatie / boeking", price: 600, d: "Laat klanten online afspraken of plaatsen boeken." },
      { id: "shop", label: "Webshop (tot 20 producten)", price: 1250, d: "Volledige verkoopomgeving inclusief betaalsysteem." },
    ],
  },
  {
    title: "Design & beleving",
    mods: [
      { id: "anim", label: "Custom animaties (GSAP)", price: 400, d: "Scroll-reveals en micro-interacties die indruk maken." },
      { id: "photo", label: "Fotografie & beeld", price: 300, d: "Professionele beelden of zorgvuldig gekozen stockfoto's." },
      { id: "newsletter", label: "Nieuwsbrief koppeling", price: 150, d: "Integratie met Mailchimp of Brevo." },
    ],
  },
];

const ALL_MODS = MODULE_GROUPS.flatMap((g) => g.mods);
const LANG_PRICE = 250;
const LANG_MAX = 5;

const SEO = [
  { id: "basis", label: "Basis SEO", price: 0, d: "Google-indexatie, nette meta-tags en een sitemap.", note: "Inbegrepen" },
  { id: "boost", label: "SEO Boost", price: 450, d: "Structured data, snelheid, interne linking en zoekwoordonderzoek." },
  { id: "programmatic", label: "Programmatic SEO — 200+ pagina's", price: 1950, d: "Automatisch gegenereerde landingspagina's (dienst × regio) voor lokale dominantie.", top: true },
];

const MAINT = [
  { id: "none", label: "Geen onderhoud", monthly: 0, d: "Je beheert de site volledig zelf." },
  { id: "basic", label: "Basis", monthly: 25, d: "Beveiligingsupdates, backups en mail-support." },
  { id: "pro", label: "Pro", monthly: 40, d: "Alles van Basis + prioritaire support en maandelijkse aanpassingen.", badge: "Aanbevolen" },
];

const eur = (n: number) => "€" + n.toLocaleString("nl-BE");

export default function PricingConfigurator() {
  const [base, setBase] = useState("multi");
  const [mods, setMods] = useState<Record<string, boolean>>({});
  const [lang, setLang] = useState(0);
  const [seo, setSeo] = useState("basis");
  const [maint, setMaint] = useState("basic");

  const toggle = (id: string) => setMods((m) => ({ ...m, [id]: !m[id] }));

  const { total, monthly, lines } = useMemo(() => {
    const lines: { label: string; price: string }[] = [];
    let total = 0;
    const b = BASES.find((x) => x.id === base)!;
    total += b.price;
    lines.push({ label: b.label, price: eur(b.price) });
    ALL_MODS.forEach((m) => {
      if (mods[m.id]) {
        total += m.price;
        lines.push({ label: m.label, price: eur(m.price) });
      }
    });
    if (lang > 0) {
      total += lang * LANG_PRICE;
      lines.push({ label: `Extra taal × ${lang}`, price: eur(lang * LANG_PRICE) });
    }
    const s = SEO.find((x) => x.id === seo)!;
    if (s.price > 0) {
      total += s.price;
      lines.push({ label: s.label, price: eur(s.price) });
    }
    const mt = MAINT.find((x) => x.id === maint)!;
    return { total, monthly: mt.monthly, lines };
  }, [base, mods, lang, seo, maint]);

  return (
    <div className="dc-pcfg">
      <div data-reveal style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {/* Step 1 */}
        <div className="dc-pstep">
          <div className="dc-pstep-head"><span className="dc-pstep-num">1</span><h2>Kies je basis</h2></div>
          <div className="dc-popts" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))" }}>
            {BASES.map((b) => (
              <button key={b.id} type="button" className={`dc-popt${base === b.id ? " is-on" : ""}`} style={{ flexDirection: "column", alignItems: "flex-start", position: "relative" }} onClick={() => setBase(b.id)}>
                {b.badge && <span style={{ position: "absolute", top: "-11px", left: "16px", background: "#ff6b00", color: "#fff", fontSize: "11px", fontWeight: 700, padding: "4px 10px", borderRadius: "999px" }}>{b.badge}</span>}
                <span className="dc-popt-t">{b.label}</span>
                <span className="dc-popt-price" style={{ fontSize: "22px" }}>{eur(b.price)}</span>
                <span className="dc-popt-d">{b.d}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2 */}
        <div className="dc-pstep">
          <div className="dc-pstep-head"><span className="dc-pstep-num">2</span><h2>Voeg modules toe</h2></div>
          {MODULE_GROUPS.map((g) => (
            <div key={g.title}>
              <div style={{ fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9a9183", fontWeight: 700, margin: "16px 0 12px" }}>{g.title}</div>
              <div className="dc-popts" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))" }}>
                {g.mods.map((m) => (
                  <button key={m.id} type="button" className={`dc-popt${mods[m.id] ? " is-on" : ""}`} style={{ alignItems: "flex-start" }} onClick={() => toggle(m.id)}>
                    <span>
                      <span className="dc-popt-t" style={{ display: "block" }}>{m.label}</span>
                      <span className="dc-popt-d" style={{ display: "block" }}>{m.d}</span>
                      <span className="dc-popt-price" style={{ fontSize: "13px" }}>+{eur(m.price)}</span>
                    </span>
                  </button>
                ))}
                {g.title === "Content & beheer" && (
                  <div className="dc-popt" style={{ cursor: "default" }}>
                    <span>
                      <span className="dc-popt-t" style={{ display: "block" }}>Extra taal</span>
                      <span className="dc-popt-d" style={{ display: "block" }}>Bereik internationale klanten.</span>
                      <span className="dc-popt-price" style={{ fontSize: "13px" }}>+{eur(LANG_PRICE)} per taal</span>
                    </span>
                    <span className="dc-stepper">
                      <button type="button" aria-label="Minder talen" onClick={() => setLang((v) => Math.max(0, v - 1))}>−</button>
                      <span style={{ minWidth: "16px", textAlign: "center", fontWeight: 700 }}>{lang}</span>
                      <button type="button" aria-label="Meer talen" onClick={() => setLang((v) => Math.min(LANG_MAX, v + 1))}>+</button>
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Step 3 */}
        <div className="dc-pstep">
          <div className="dc-pstep-head"><span className="dc-pstep-num">3</span><h2>Kies je SEO-aanpak</h2></div>
          <div className="dc-popts">
            {SEO.map((s) => (
              <button key={s.id} type="button" className={`dc-popt${seo === s.id ? " is-on" : ""}`} onClick={() => setSeo(s.id)}>
                <span>
                  <span className="dc-popt-t" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    {s.top && <span style={{ fontSize: "11px", fontWeight: 700, background: "#ff6b00", color: "#fff", padding: "3px 8px", borderRadius: "6px" }}>TOP</span>}
                    {s.label}
                  </span>
                  <span className="dc-popt-d">{s.d}</span>
                </span>
                <span className="dc-popt-price">{s.note ?? "+" + eur(s.price)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 4 */}
        <div className="dc-pstep">
          <div className="dc-pstep-head"><span className="dc-pstep-num">4</span><h2>Onderhoud &amp; hosting</h2></div>
          <div className="dc-popts" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))" }}>
            {MAINT.map((m) => (
              <button key={m.id} type="button" className={`dc-popt${maint === m.id ? " is-on" : ""}`} style={{ flexDirection: "column", alignItems: "flex-start", position: "relative" }} onClick={() => setMaint(m.id)}>
                {m.badge && <span style={{ position: "absolute", top: "-11px", left: "16px", background: "#2e3126", color: "#fff", fontSize: "11px", fontWeight: 700, padding: "4px 10px", borderRadius: "999px" }}>{m.badge}</span>}
                <span className="dc-popt-t">{m.label}</span>
                <span className="dc-popt-price" style={{ fontSize: "22px" }}>{m.monthly === 0 ? "€0" : `${eur(m.monthly)}/mnd`}</span>
                <span className="dc-popt-d">{m.d}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      <aside data-reveal className="dc-psummary">
        <h3>Jouw configuratie</h3>
        <div style={{ marginBottom: "10px" }}>
          {lines.map((l, i) => (
            <div key={i} className="dc-pline"><span>{l.label}</span><span>{l.price}</span></div>
          ))}
        </div>
        <div className="dc-ptotal">
          <span style={{ fontSize: "15px", color: "rgba(244,248,245,0.8)" }}>Eenmalig</span>
          <span className="dc-ptotal-n">{eur(total)}</span>
        </div>
        <div style={{ textAlign: "right", fontSize: "12px", color: "rgba(244,248,245,0.5)", marginTop: "2px" }}>excl. 21% btw</div>
        {monthly > 0 && (
          <div className="dc-pline" style={{ borderBottom: "none", marginTop: "8px" }}>
            <span>Onderhoud</span><span style={{ color: "#ff6b00", fontWeight: 700 }}>{eur(monthly)}/mnd</span>
          </div>
        )}
        <Link href="/contact" className="dc-btn dc-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "20px", borderRadius: "13px" }}>
          Vraag deze offerte aan <span aria-hidden="true">→</span>
        </Link>
        <p style={{ fontSize: "12.5px", lineHeight: 1.5, color: "rgba(244,248,245,0.55)", margin: "14px 0 0", textAlign: "center" }}>Richtprijs — je krijgt een definitieve offerte na een kort, vrijblijvend gesprek.</p>
      </aside>
    </div>
  );
}
