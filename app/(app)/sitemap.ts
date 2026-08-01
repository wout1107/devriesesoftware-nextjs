import { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { services } from '@/scripts/data/services'
import { cities } from '@/scripts/data/cities'

const SITE_URL = 'https://devriesesoftware.be'

export const revalidate = 86400

/**
 * Datum van de laatste inhoudelijke wijziging aan de statische pagina's.
 * Bewust hardcoded: als we hier `new Date()` gebruiken, krijgt elke pagina bij
 * elke build een nieuwe <lastmod> en negeert Google het signaal. Bump deze
 * datum wanneer je de copy van de statische pagina's aanpast.
 */
const CONTENT_UPDATED = new Date('2026-08-01T00:00:00.000Z')

type Meta = { updatedAt?: string | null }

function lastMod(doc: Meta | undefined, fallback: Date): Date {
    return doc?.updatedAt ? new Date(doc.updatedAt) : fallback
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const fallback = CONTENT_UPDATED

    // Alles wat uit de CMS komt in één keer ophalen; faalt de DB, dan vallen we
    // terug op de statische data zodat de sitemap nooit leeg is.
    let postDocs: any[] = []
    let serviceDocs: any[] = []
    let cityDocs: any[] = []
    let localDocs: any[] = []

    try {
        const payload = await getPayload({ config: configPromise })
        const [posts, svcs, ctys, locals] = await Promise.all([
            payload.find({
                collection: 'posts',
                where: { status: { equals: 'published' } },
                limit: 1000,
                depth: 0,
            }),
            payload.find({ collection: 'services', limit: 200, depth: 0 }),
            payload.find({ collection: 'cities', limit: 200, depth: 0 }),
            payload.find({ collection: 'local-pages', limit: 2000, depth: 0 }),
        ])
        postDocs = posts.docs
        serviceDocs = svcs.docs
        cityDocs = ctys.docs
        localDocs = locals.docs
    } catch {
        // stil: we gebruiken de fallback-data hieronder
    }

    const serviceBySlug = new Map<string, Meta>(serviceDocs.map((d: any) => [d.slug, d]))
    const cityBySlug = new Map<string, Meta>(cityDocs.map((d: any) => [d.slug, d]))
    const localBySlug = new Map<string, Meta>(localDocs.map((d: any) => [d.slug, d]))

    const staticEntries: MetadataRoute.Sitemap = [
        { url: SITE_URL, lastModified: fallback, changeFrequency: 'weekly', priority: 1.0 },
        { url: `${SITE_URL}/services`, lastModified: fallback, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${SITE_URL}/pricing`, lastModified: fallback, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${SITE_URL}/regio`, lastModified: fallback, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${SITE_URL}/portfolio`, lastModified: fallback, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${SITE_URL}/over-ons`, lastModified: fallback, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${SITE_URL}/blog`, lastModified: fallback, changeFrequency: 'weekly', priority: 0.7 },
        { url: `${SITE_URL}/contact`, lastModified: fallback, changeFrequency: 'yearly', priority: 0.7 },
        { url: `${SITE_URL}/partner`, lastModified: fallback, changeFrequency: 'monthly', priority: 0.6 },
        { url: `${SITE_URL}/privacy`, lastModified: fallback, changeFrequency: 'yearly', priority: 0.3 },
        { url: `${SITE_URL}/cookies`, lastModified: fallback, changeFrequency: 'yearly', priority: 0.3 },
        { url: `${SITE_URL}/terms`, lastModified: fallback, changeFrequency: 'yearly', priority: 0.3 },
    ]

    // Dienst-hubs: focusdiensten (digitalisatie, automatisatie, ERP, security,
    // hosting) krijgen een hogere prioriteit dan de web-diensten.
    const serviceHubs: MetadataRoute.Sitemap = services.map((s) => ({
        url: `${SITE_URL}/${s.slug}`,
        lastModified: lastMod(serviceBySlug.get(s.slug), fallback),
        changeFrequency: 'monthly' as const,
        priority: s.order <= 8 ? 0.9 : 0.75,
    }))

    const regionHubs: MetadataRoute.Sitemap = cities.map((c) => ({
        url: `${SITE_URL}/regio/${c.slug}`,
        lastModified: lastMod(cityBySlug.get(c.slug), fallback),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }))

    const localPages: MetadataRoute.Sitemap = []
    for (const s of services) {
        for (const c of cities) {
            localPages.push({
                url: `${SITE_URL}/${s.slug}/${c.slug}`,
                lastModified: lastMod(localBySlug.get(`${s.slug}--${c.slug}`), fallback),
                changeFrequency: 'monthly',
                priority: s.order <= 8 ? 0.65 : 0.55,
            })
        }
    }

    const blogEntries: MetadataRoute.Sitemap = postDocs.map((p: any) => ({
        url: `${SITE_URL}/blog/${p.slug}`,
        lastModified: lastMod(p, fallback),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }))

    return [
        ...staticEntries,
        ...serviceHubs,
        ...regionHubs,
        ...localPages,
        ...blogEntries,
    ]
}
