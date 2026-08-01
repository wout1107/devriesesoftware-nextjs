import Link from "next/link";
import "./site-footer.css";

export default function SiteFooter() {
  return (
    <footer className="dc-footer">
      <div className="dc-footer-inner">
        <div className="dc-footer-grid">
          <div className="dc-footer-brand">
            <Link href="/" className="dc-footer-lockup">
              <span className="dc-footer-chip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/ds-chip-olive.png" alt="Devriese Software" />
              </span>
              <span className="dc-footer-name">
                Devriese Software
                <span className="dc-footer-tag">DRIVEN BY CODE</span>
              </span>
            </Link>
            <p className="dc-footer-desc">
              Digitalisatie en automatisatie voor KMO&apos;s, vanuit Tielt. Odoo, software op maat,
              cybersecurity en managed hosting — met een team van vijf specialisten, voor heel Vlaanderen.
            </p>
            <span className="dc-footer-badge">
              <span className="dc-footer-stars">★★★★★</span>
              <span>5.0 op Google</span>
            </span>
          </div>

          <div className="dc-footer-col">
            <div className="dc-footer-head">Diensten</div>
            <Link href="/digitalisering">Digitalisering</Link>
            <Link href="/procesautomatisering">Procesautomatisering</Link>
            <Link href="/odoo-implementatie">Odoo implementatie</Link>
            <Link href="/odoo-development">Odoo development</Link>
            <Link href="/software-op-maat">Software op maat</Link>
          </div>

          <div className="dc-footer-col">
            <div className="dc-footer-head">Beheer &amp; web</div>
            <Link href="/cybersecurity">Cybersecurity</Link>
            <Link href="/webhosting">Hosting &amp; beheer</Link>
            <Link href="/website-laten-maken">Websites</Link>
            <Link href="/webshop-laten-maken">Webshops</Link>
            <Link href="/services">Alle diensten</Link>
          </div>

          <div className="dc-footer-col">
            <div className="dc-footer-head">Bedrijf</div>
            <Link href="/over-ons">Over ons</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/pricing">Prijzen</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/regio">Regio&apos;s</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
          </div>

          <div className="dc-footer-col">
            <div className="dc-footer-head">Contact</div>
            <a href="mailto:info@devriesesoftware.be">info@devriesesoftware.be</a>
            <a href="tel:+32498525482">+32 498 52 54 82</a>
            <span className="dc-footer-addr">
              Vinktse Binnenweg 3<br />
              8700 Kanegem (Tielt)
            </span>
          </div>
        </div>

        <div className="dc-footer-bottom">
          <span>© 2026 Devriese Software — Alle rechten voorbehouden · BTW BE 1017.993.323</span>
          <span className="dc-footer-made">
            Met code gemaakt in Tielt <span className="dc-footer-dot" />
          </span>
        </div>
      </div>
    </footer>
  );
}
