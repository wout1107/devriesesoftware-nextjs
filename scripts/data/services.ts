export type ServiceData = {
    slug: string
    name: string
    shortLabel: string
    shortDescription: string
    longDescription: string
    icon: string
    features: { title: string; description: string; icon: string }[]
    order: number
}

// Volgorde = strategische focus: digitalisatie & automatisatie eerst,
// daarna ERP/software/infra, websites & marketing als aanvullende diensten.
export const services: ServiceData[] = [
    {
        slug: 'digitalisering',
        name: 'Digitalisering van bedrijfsprocessen',
        shortLabel: 'Digitalisering',
        icon: 'Workflow',
        order: 1,
        shortDescription:
            'Van papier en Excel naar één digitaal systeem waarin uw hele bedrijf samenkomt.',
        longDescription:
            'Digitalisering is meer dan software kopen. Wij brengen eerst uw processen in kaart, schrappen wat overbodig is en bouwen daarna pas: een digitale werkstroom waarin offertes, orders, planning, dossiers en facturatie in één omgeving leven. Minder dubbel invoeren, minder fouten, meer overzicht — met een team van vijf specialisten en een vast aanspreekpunt in België.',
        features: [
            { title: 'Procesanalyse', description: 'Eerst begrijpen, dan digitaliseren', icon: 'Search' },
            { title: 'Papierloos werken', description: 'Documenten en handtekeningen digitaal', icon: 'FileText' },
            { title: 'Eén bron van waarheid', description: 'Geen losse Excels meer', icon: 'Database' },
            { title: 'Opleiding inbegrepen', description: 'Uw team draait zelfstandig', icon: 'GraduationCap' },
        ],
    },
    {
        slug: 'procesautomatisering',
        name: 'Procesautomatisering',
        shortLabel: 'Automatisatie',
        icon: 'Bot',
        order: 2,
        shortDescription:
            'Repetitief werk laten verdwijnen: koppelingen, workflows en scripts die uren per week besparen.',
        longDescription:
            'Elke keer dat iemand data van het ene scherm naar het andere overtypt, verliest u geld. Wij automatiseren die stappen: systemen die met elkaar praten via API, documenten die zichzelf genereren, mails en taken die automatisch vertrekken, rapporten die vanzelf in uw mailbox belanden. We rekenen de terugverdientijd vooraf door, zodat u weet wat het oplevert voor u beslist.',
        features: [
            { title: 'API-koppelingen', description: 'Uw systemen praten met elkaar', icon: 'Plug' },
            { title: 'Workflows', description: 'Taken en mails automatisch', icon: 'Zap' },
            { title: 'Documentgeneratie', description: 'Offertes en rapporten vanzelf', icon: 'FileOutput' },
            { title: 'ROI vooraf', description: 'Bespaarde uren berekend', icon: 'TrendingUp' },
        ],
    },
    {
        slug: 'odoo-implementatie',
        name: 'Odoo implementatie',
        shortLabel: 'Odoo implementatie',
        icon: 'Boxes',
        order: 3,
        shortDescription:
            'Odoo ERP invoeren zonder kopzorgen: analyse, configuratie, datamigratie en opleiding.',
        longDescription:
            'Van CRM en verkoop tot voorraad, facturatie en boekhouding: wij implementeren Odoo stap voor stap in uw KMO. We analyseren uw processen, configureren de juiste modules, migreren uw data en leiden uw team op. Zo start u met een ERP dat vanaf dag één werkt.',
        features: [
            { title: 'Procesanalyse', description: 'Eerst begrijpen, dan bouwen', icon: 'Search' },
            { title: 'Datamigratie', description: 'Klanten, producten & historiek mee', icon: 'Database' },
            { title: 'Opleiding', description: 'Uw team zelfstandig aan de slag', icon: 'GraduationCap' },
            { title: 'Support', description: 'Ook na go-live bereikbaar', icon: 'LifeBuoy' },
        ],
    },
    {
        slug: 'odoo-development',
        name: 'Odoo development',
        shortLabel: 'Odoo development',
        icon: 'Puzzle',
        order: 4,
        shortDescription:
            'Maatwerk Odoo-modules, integraties en aanpassingen door ervaren Odoo developers.',
        longDescription:
            'Odoo is krachtig, maar pas écht waardevol als het exact aansluit op uw bedrijfsprocessen. Wij ontwikkelen maatwerk modules, passen bestaande flows aan en koppelen Odoo aan uw webshop, website of externe systemen via de API. Python en OWL, netjes upgrade-proof gebouwd door een team dat dagelijks in Odoo zit.',
        features: [
            { title: 'Maatwerk modules', description: 'Exact op uw proces afgestemd', icon: 'Puzzle' },
            { title: 'API-integraties', description: 'Koppel webshop, boekhouding & meer', icon: 'Plug' },
            { title: 'Upgrade-proof', description: 'Nette code, klaar voor nieuwe versies', icon: 'ShieldCheck' },
            { title: 'Python & OWL', description: 'Backend én frontend expertise', icon: 'Code' },
        ],
    },
    {
        slug: 'software-op-maat',
        name: 'Software op maat',
        shortLabel: 'Software op maat',
        icon: 'Code',
        order: 5,
        shortDescription:
            'Bespoke software-oplossingen voor unieke bedrijfsprocessen die geen standaard pakket aankan.',
        longDescription:
            'Wanneer Excel niet meer volstaat en SaaS te beperkend is. Wij bouwen op maat gecodeerde tools, automatiseringen en interne systemen exact afgestemd op hoe u werkt. Met vijf developers in het team leveren we ook grotere trajecten binnen een realistische timing.',
        features: [
            { title: 'Bespoke', description: '100% op uw proces afgestemd', icon: 'Wrench' },
            { title: 'Automatisering', description: 'Bespaart uren per week', icon: 'Bot' },
            { title: 'Eigendom', description: 'Code is uw eigendom', icon: 'Key' },
            { title: 'Onderhoud', description: 'Lange-termijn support', icon: 'LifeBuoy' },
        ],
    },
    {
        slug: 'webapplicatie-laten-maken',
        name: 'Webapplicatie laten maken',
        shortLabel: 'Webapplicatie',
        icon: 'LayoutDashboard',
        order: 6,
        shortDescription:
            'SaaS platforms en bedrijfsapplicaties op maat: dashboards, portalen, automatisering.',
        longDescription:
            'Custom webapplicaties die uw bedrijfsprocessen digitaliseren. Van klantportaal tot management dashboard, met user authentication, rolbeheer en API-integraties. Schaalbaar gebouwd met Node.js en moderne databases.',
        features: [
            { title: 'Op maat', description: 'Exact uw workflow', icon: 'Settings' },
            { title: 'Authentication', description: 'Veilige login & rolbeheer', icon: 'Lock' },
            { title: 'API-integratie', description: 'Koppel met bestaande systemen', icon: 'Plug' },
            { title: 'Schaalbaar', description: 'Groeit mee met uw bedrijf', icon: 'TrendingUp' },
        ],
    },
    {
        slug: 'cybersecurity',
        name: 'Cybersecurity',
        shortLabel: 'Cybersecurity',
        icon: 'ShieldCheck',
        order: 7,
        shortDescription:
            'Security audits, hardening en monitoring die uw bedrijfsdata en systemen effectief beschermen.',
        longDescription:
            'Eén geslaagde phishingmail of één lek in een verouderde server kan een KMO dagen platleggen. Wij brengen uw risico\'s in kaart met een concrete security audit, dichten de gaten (patching, hardening, MFA, backups die écht terugzetten) en zetten monitoring op die afwijkend gedrag meteen opmerkt. Praktisch en betaalbaar, afgestemd op NIS2 en GDPR — geen angstverkoop, wel maatregelen die werken.',
        features: [
            { title: 'Security audit', description: 'Concrete risico\'s, geen vaag rapport', icon: 'Search' },
            { title: 'Hardening & patching', description: 'Servers, apps en toegangen dicht', icon: 'Lock' },
            { title: 'Backup & herstel', description: 'Getest terugzetten, niet enkel bewaren', icon: 'Database' },
            { title: 'Monitoring 24/7', description: 'Alarm bij verdacht gedrag', icon: 'Activity' },
        ],
    },
    {
        slug: 'webhosting',
        name: 'Hosting & serverbeheer',
        shortLabel: 'Hosting',
        icon: 'Server',
        order: 8,
        shortDescription:
            'Managed hosting op Europese servers: snel, beveiligd, gemonitord en volledig door ons beheerd.',
        longDescription:
            'Hosting is meer dan een schijfje ruimte. Wij draaien uw website, webshop, Odoo of maatwerk-applicatie op eigen beheerde servers en edge-infrastructuur binnen de EU: SSL, dagelijkse backups, updates, uptime-monitoring en herstel wanneer het misgaat. Eén partij verantwoordelijk voor code én server — geen doorverwijzingen tussen leveranciers.',
        features: [
            { title: 'EU-datacenters', description: 'GDPR-conform, geen VS-cloud', icon: 'Globe' },
            { title: '99,9% uptime', description: 'Monitoring dag en nacht', icon: 'Activity' },
            { title: 'Dagelijkse backups', description: 'Snel herstel bij incidenten', icon: 'Database' },
            { title: 'Beheerd door ons', description: 'Updates & security inbegrepen', icon: 'Server' },
        ],
    },
    {
        slug: 'website-onderhoud',
        name: 'Website onderhoud',
        shortLabel: 'Onderhoud',
        icon: 'Wrench',
        order: 9,
        shortDescription:
            'Maandelijkse onderhoudscontracten: updates, beveiliging, backups en performance-monitoring.',
        longDescription:
            'Een website is nooit af. Met onze maandcontracten blijft uw site veilig, snel en up-to-date. Inclusief proactieve monitoring, automatische backups en SEO-checks.',
        features: [
            { title: 'Updates', description: 'Plugins & dependencies', icon: 'RefreshCw' },
            { title: 'Backups', description: 'Dagelijks automatisch', icon: 'Database' },
            { title: 'Beveiliging', description: 'Hardening & monitoring', icon: 'Shield' },
            { title: 'Support', description: 'Snel bereikbaar', icon: 'Headphones' },
        ],
    },
    {
        slug: 'app-ontwikkeling',
        name: 'App ontwikkeling',
        shortLabel: 'Mobile app',
        icon: 'Smartphone',
        order: 10,
        shortDescription:
            'Native en cross-platform mobile apps voor iOS en Android, gebouwd met React Native.',
        longDescription:
            'Mobile apps die werken op iPhone én Android dankzij React Native. Push notifications, offline modus, integratie met camera/GPS. Van idee tot publicatie in App Store en Play Store.',
        features: [
            { title: 'iOS + Android', description: 'Eén codebase, twee platforms', icon: 'Smartphone' },
            { title: 'Push notifications', description: 'Bereik gebruikers direct', icon: 'Bell' },
            { title: 'Offline first', description: 'Werkt zonder internet', icon: 'WifiOff' },
            { title: 'App stores', description: 'Publicatie inbegrepen', icon: 'Upload' },
        ],
    },
    {
        slug: 'online-boeking-systeem',
        name: 'Online boekingssysteem',
        shortLabel: 'Boekingssysteem',
        icon: 'Calendar',
        order: 11,
        shortDescription:
            'Boekingsmodules op maat voor kappers, therapeuten, B&B\'s en consultants — 24/7 reserveren.',
        longDescription:
            'Klanten reserveren zelf hun afspraak, gesynchroniseerd met Google Calendar of Outlook. Automatische bevestigings- en herinnermails verminderen no-shows aanzienlijk.',
        features: [
            { title: 'Agenda-sync', description: 'Google + Outlook', icon: 'Calendar' },
            { title: 'Reminders', description: 'Minder no-shows', icon: 'Bell' },
            { title: 'Online betaling', description: 'Vooraf betalen optioneel', icon: 'CreditCard' },
            { title: 'Eigen branding', description: 'Past in uw website', icon: 'Palette' },
        ],
    },
    {
        slug: 'website-laten-maken',
        name: 'Website laten maken',
        shortLabel: 'Website laten maken',
        icon: 'Globe',
        order: 12,
        shortDescription:
            'Razendsnelle, op maat ontwikkelde websites die scoren in Google en bezoekers omzetten in klanten.',
        longDescription:
            'Wij bouwen websites met moderne technologie zoals Next.js en React. Geen templates, maar een unieke uitstraling met perfecte Lighthouse-scores en gebruiksvriendelijk CMS. Ideaal voor KMO\'s, zelfstandigen en bedrijven die online willen groeien.',
        features: [
            { title: 'Razendsnel', description: 'Lighthouse 95+ score gegarandeerd', icon: 'Zap' },
            { title: 'Mobile First', description: 'Perfect op elk scherm', icon: 'Smartphone' },
            { title: 'SEO-klaar', description: 'Geoptimaliseerd voor Google', icon: 'Search' },
            { title: 'CMS', description: 'Eenvoudig zelf beheren', icon: 'Edit' },
        ],
    },
    {
        slug: 'webshop-laten-maken',
        name: 'Webshop laten maken',
        shortLabel: 'Webshop',
        icon: 'ShoppingCart',
        order: 13,
        shortDescription:
            'E-commerce platforms met betaalintegratie, voorraadbeheer en optimale conversie.',
        longDescription:
            'Of u nu kiest voor Shopify, Medusa of een volledig op maat gecodeerde Next.js webshop: wij bouwen e-commerce omgevingen met Bancontact, Payconiq en automatische facturatie. Snelheid en check-out flow staan centraal.',
        features: [
            { title: 'Betaalmethodes', description: 'Bancontact, Payconiq, Mollie', icon: 'CreditCard' },
            { title: 'Voorraad', description: 'Realtime synchronisatie', icon: 'Package' },
            { title: 'Snelle check-out', description: 'Minder afhakers', icon: 'CheckCircle2' },
            { title: 'Mobile-first', description: 'Verkoop ook via smartphone', icon: 'Smartphone' },
        ],
    },
    {
        slug: 'seo-optimalisatie',
        name: 'SEO optimalisatie',
        shortLabel: 'SEO',
        icon: 'Search',
        order: 14,
        shortDescription:
            'Technische en lokale SEO zodat uw bedrijf bovenaan staat in Google voor relevante zoektermen.',
        longDescription:
            'SEO die werkt: technische audits, Core Web Vitals, schema.org markup, lokale optimalisatie en content strategie. Wij focussen op meetbaar resultaat in plaats van vage rapporten.',
        features: [
            { title: 'Technische SEO', description: 'Core Web Vitals & schema', icon: 'Code' },
            { title: 'Lokale SEO', description: 'Google My Business optimalisatie', icon: 'MapPin' },
            { title: 'Content', description: 'Zoekwoord-onderzoek + tekst', icon: 'FileText' },
            { title: 'Rapportage', description: 'Maandelijks meetbaar resultaat', icon: 'BarChart3' },
        ],
    },
    {
        slug: 'webdesign-bureau',
        name: 'Webdesign bureau',
        shortLabel: 'Webdesign',
        icon: 'Palette',
        order: 15,
        shortDescription:
            'UX/UI design dat conversie verhoogt en uw merkidentiteit versterkt.',
        longDescription:
            'Strak design dat verder gaat dan plaatjes kiezen. We bouwen de gebruikerservaring op vanaf wireframe tot pixel-perfect mockup, met focus op conversie en toegankelijkheid (WCAG).',
        features: [
            { title: 'UX research', description: 'Gebruiker centraal', icon: 'Users' },
            { title: 'Pixel-perfect', description: 'Tot in het detail', icon: 'Eye' },
            { title: 'Toegankelijk', description: 'WCAG-conform', icon: 'Accessibility' },
            { title: 'Brand identity', description: 'Versterkt uw merk', icon: 'Award' },
        ],
    },
]
