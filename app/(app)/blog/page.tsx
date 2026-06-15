/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import Link from "next/link";
import Image from "next/image";
import Grain from "@/components/site/Grain";
import { SITE_URL } from "@/lib/seo/jsonLd";
import "../home.css";
import "../sub.css";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog & nieuws | Devriese Software",
  description:
    "Nieuws, projectopleveringen en inzichten van Devriese Software. App-launches, nieuwe technieken en wat er speelt in de informaticawereld.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Blog & nieuws | Devriese Software",
    description: "Nieuws, projectopleveringen en inzichten van Devriese Software.",
    url: `${SITE_URL}/blog`,
    type: "website",
    locale: "nl_BE",
  },
};

const CATEGORY_LABELS: Record<string, string> = {
  nieuws: "Nieuws",
  project: "Projectoplevering",
  techniek: "Techniek & tools",
  sector: "Sector & actualiteit",
};

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("nl-BE", { day: "numeric", month: "long", year: "numeric" });

async function loadPosts() {
  try {
    const payload = await getPayload({ config: configPromise });
    const { docs } = await payload.find({
      collection: "posts",
      where: { status: { equals: "published" } },
      sort: "-publishedDate",
      depth: 1,
      limit: 100,
    });
    return docs as any[];
  } catch {
    return [] as any[];
  }
}

function cover(post: any): { url?: string; alt?: string } | null {
  return typeof post.coverImage === "object" && post.coverImage ? post.coverImage : null;
}

export default async function BlogIndex() {
  const posts = await loadPosts();
  const featured = posts.find((p) => p.featured) || posts[0] || null;
  const rest = posts.filter((p) => p !== featured);

  return (
    <div className="dc-page">
      <section data-par-scope className="dc-subhero" style={{ minHeight: "auto" }}>
        <div data-par="0.18" className="dc-blob dc-blob-a" />
        <div data-par="0.26" className="dc-blob dc-blob-b" />
        <Grain id="grBlogHero" opacity={0.5} blend="soft-light" freq="0.82" />
        <div className="dc-subhero-inner" style={{ paddingBottom: "40px" }}>
          <div data-hero-eyebrow className="dc-eyebrow"><span className="dc-eyebrow-line" /> Blog &amp; nieuws</div>
          <h1 className="dc-h1" style={{ maxWidth: "17ch" }}>
            <span data-hero-line className="dc-hero-mask"><span>Wat er speelt bij</span></span>
            <span data-hero-line className="dc-hero-mask"><span>Devriese <span className="dc-orange">Software.</span></span></span>
          </h1>
          <p data-hero-sub className="dc-lead" style={{ margin: 0 }}>App-launches, opgeleverde projecten, nieuwe technieken en wat er beweegt in de informaticawereld.</p>
        </div>
      </section>

      {posts.length === 0 ? (
        <section className="dc-sec-light">
          <div className="dc-wrap" style={{ textAlign: "center", maxWidth: "640px" }}>
            <h2 className="dc-h2-dark" style={{ fontSize: "clamp(28px,4vw,44px)", marginBottom: "14px" }}>Binnenkort meer nieuws</h2>
            <p style={{ fontSize: "17px", color: "#5a6358" }}>
              De eerste berichten zijn onderweg. Kom binnenkort terug of <Link href="/contact">neem contact op</Link>.
            </p>
          </div>
        </section>
      ) : (
        <>
          {featured && (
            <section data-par-scope className="dc-sec-light" style={{ paddingBottom: "clamp(30px,5vw,56px)" }}>
              <Link href={`/blog/${featured.slug}`} className="dc-feat-post" style={{ textDecoration: "none" }}>
                <div data-clip className="dc-feat-img">
                  {cover(featured)?.url ? (
                    <Image src={cover(featured)!.url!} alt={cover(featured)!.alt || featured.title} width={760} height={480} />
                  ) : (
                    <Image src="/assets/PlanToParty.webp" alt={featured.title} width={760} height={480} />
                  )}
                </div>
                <div data-reveal>
                  <div className="dc-post-cat">{CATEGORY_LABELS[featured.category] || featured.category}</div>
                  <h2 className="dc-feat-t">{featured.title}</h2>
                  <p className="dc-pf-d" style={{ maxWidth: "52ch" }}>{featured.excerpt}</p>
                  <div className="dc-post-meta" style={{ marginBottom: "18px" }}>{fmtDate(featured.publishedDate)}</div>
                  <span className="dc-btn dc-btn-primary">Lees artikel <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            </section>
          )}

          {rest.length > 0 && (
            <section className="dc-sec-light" style={{ paddingTop: "0" }}>
              <div className="dc-post-grid">
                {rest.map((post) => {
                  const c = cover(post);
                  return (
                    <Link key={post.id} href={`/blog/${post.slug}`} className="dc-post-card" style={{ textDecoration: "none" }}>
                      <div className="dc-post-card-img">
                        {c?.url ? (
                          <Image src={c.url} alt={c.alt || post.title} width={480} height={300} />
                        ) : (
                          <Image src="/DevrieseSoftwareRond.webp" alt="" width={120} height={120} style={{ objectFit: "contain", padding: "40px" }} />
                        )}
                      </div>
                      <div className="dc-post-card-body">
                        <div className="dc-post-cat">{CATEGORY_LABELS[post.category] || post.category}</div>
                        <h3 className="dc-post-card-t">{post.title}</h3>
                        <p className="dc-post-card-ex">{post.excerpt}</p>
                        <div className="dc-post-meta">{fmtDate(post.publishedDate)} · Lees meer →</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
