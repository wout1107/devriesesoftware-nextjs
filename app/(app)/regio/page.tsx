import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
import FadeUp from '@/components/animations/FadeUp'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { SITE_URL, breadcrumbJsonLd, jsonLdScript } from '@/lib/seo/jsonLd'
import { cities } from '@/scripts/data/cities'
import { services } from '@/scripts/data/services'
import '@/styles/Seo.css'

export const revalidate = 86400

const url = `${SITE_URL}/regio`
const title = 'Werkgebied — actief in heel Vlaanderen | Devriese Software'
const description =
    'Devriese Software werkt vanuit Tielt voor bedrijven in heel Vlaanderen. Kies uw stad voor digitalisering, automatisatie, Odoo, software, security en hosting.'

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        title,
        description,
        url,
        type: 'website',
        locale: 'nl_BE',
        siteName: 'Devriese Software',
    },
    twitter: { card: 'summary_large_image', title, description },
}

const PROVINCE_LABELS: Record<string, string> = {
    'west-vlaanderen': 'West-Vlaanderen',
    'oost-vlaanderen': 'Oost-Vlaanderen',
    'antwerpen': 'Antwerpen',
    'vlaams-brabant': 'Vlaams-Brabant',
    'limburg': 'Limburg',
}

const PROVINCE_ORDER = [
    'west-vlaanderen',
    'oost-vlaanderen',
    'antwerpen',
    'vlaams-brabant',
    'limburg',
]

export default function RegioIndex() {
    const crumbsLd = breadcrumbJsonLd([
        { name: 'Home', url: SITE_URL },
        { name: 'Regio', url },
    ])

    const byProvince = PROVINCE_ORDER.map((prov) => ({
        prov,
        items: cities
            .filter((c) => c.province === prov)
            .sort((a, b) => a.name.localeCompare(b.name)),
    })).filter((g) => g.items.length > 0)

    return (
        <div className="seo">
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(crumbsLd)} />

            {/* Hero */}
            <section className="seo__hero">
                <div className="seo__hero-bg" aria-hidden />
                <div className="seo__orbs" aria-hidden>
                    <span className="seo__orb seo__orb--green-tr" />
                    <span className="seo__orb seo__orb--orange-bl" />
                </div>
                <div className="seo__hero-content">
                    <Breadcrumbs items={[{ name: 'Regio' }]} />
                    <FadeUp>
                        <span className="seo__eyebrow">
                            <MapPin size={16} />
                            Werkgebied
                        </span>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <h1 className="seo__title">
                            Uw digitale partner in{' '}
                            <span className="seo__title-accent">heel Vlaanderen</span>
                        </h1>
                    </FadeUp>
                    <FadeUp delay={0.2}>
                        <p className="seo__lead">
                            Vanuit Kanegem (Tielt) begeleiden wij bedrijven in {cities.length} steden en
                            gemeenten bij digitalisering, procesautomatisering, Odoo, software op maat,
                            cybersecurity en hosting. Kies uw stad voor lokale informatie.
                        </p>
                    </FadeUp>
                    <FadeUp delay={0.3}>
                        <div className="seo__cta-row">
                            <Link href="/contact" className="seo-btn seo-btn--primary">
                                Vraag offerte aan
                                <ArrowRight size={18} />
                            </Link>
                            <a href="tel:+32498525482" className="seo-btn seo-btn--secondary">
                                <Phone size={18} />
                                +32 498 52 54 82
                            </a>
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* Cities per province */}
            <section className="seo__section seo__section--beige">
                <div className="seo__container seo__container--wide">
                    <FadeUp>
                        <div className="seo__section-header">
                            <span className="seo__eyebrow">
                                <MapPin size={14} />
                                Lokale aanwezigheid
                            </span>
                            <h2 className="seo__h2">Steden en regio&apos;s waar wij werken</h2>
                            <p className="seo__lead">
                                Elke regiopagina bundelt onze diensten voor die stad, met lokale context en
                                contactgegevens.
                            </p>
                        </div>
                    </FadeUp>

                    <div>
                        {byProvince.map((g) => (
                            <FadeUp key={g.prov}>
                                <div className="seo__province-group">
                                    <h3 className="seo__province-title">
                                        {PROVINCE_LABELS[g.prov] || g.prov}
                                    </h3>
                                    <div className="seo__city-grid">
                                        {g.items.map((c) => (
                                            <Link
                                                key={c.slug}
                                                href={`/regio/${c.slug}`}
                                                className="seo__city-link"
                                            >
                                                <span>{c.name}</span>
                                                <ArrowRight size={16} />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="seo__section seo__section--white">
                <div className="seo__container seo__container--wide">
                    <FadeUp>
                        <div className="seo__section-header seo__section-header--centered">
                            <h2 className="seo__h2 seo__h2--centered">Onze diensten per regio</h2>
                            <p className="seo__lead seo__lead--centered">
                                Elke dienst heeft een eigen overzichtspagina met alle steden waar we ze aanbieden.
                            </p>
                        </div>
                    </FadeUp>
                    <div className="seo__city-grid">
                        {[...services]
                            .sort((a, b) => a.order - b.order)
                            .map((s) => (
                                <Link key={s.slug} href={`/${s.slug}`} className="seo__city-link">
                                    <span>{s.shortLabel}</span>
                                    <ArrowRight size={16} />
                                </Link>
                            ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="seo__section seo__section--dark">
                <div className="seo__orbs" aria-hidden>
                    <span className="seo__orb seo__orb--orange-bl" style={{ opacity: 0.12 }} />
                </div>
                <div className="seo__container seo__cta-band seo__cta-band--dark">
                    <FadeUp>
                        <h2 className="seo__cta-band-title" style={{ color: 'var(--color-beige)' }}>
                            Niet uw stad gezien?
                        </h2>
                        <p className="seo__cta-band-text">
                            Wij werken voor klanten in heel Vlaanderen. Vraag een vrijblijvende offerte aan en we
                            komen graag tot bij u.
                        </p>
                        <div className="seo__cta-row seo__cta-row--centered">
                            <Link href="/contact" className="seo-btn seo-btn--primary">
                                Vraag een offerte
                                <ArrowRight size={20} />
                            </Link>
                            <a href="tel:+32498525482" className="seo-btn seo-btn--white">
                                <Phone size={20} />
                                +32 498 52 54 82
                            </a>
                        </div>
                    </FadeUp>
                </div>
            </section>
        </div>
    )
}
