import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { WORK } from "@/lib/work-data";

export const Route = createFileRoute("/travail/$slug")({
  loader: ({ params }) => {
    const item = WORK.find((w) => w.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.item.title} — ${loaderData.item.client} · JM La Prod` },
          { name: "description", content: loaderData.item.excerpt },
          {
            property: "og:title",
            content: `${loaderData.item.title} — JM La Prod`,
          },
          { property: "og:description", content: loaderData.item.excerpt },
          { property: "og:image", content: loaderData.item.image },
        ]
      : [{ title: "Réalisation — JM La Prod" }],
  }),
  component: CaseStudy,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-edge pt-36 sm:pt-44 pb-28 sm:pb-44">
        <p className="eyebrow text-coral-deep mb-4">404</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl">Cette réalisation n'existe pas.</h1>
        <Link to="/travail" className="eyebrow text-ink/60 mt-8 inline-block">
          ← Retour au travail
        </Link>
      </div>
    </SiteLayout>
  ),
});

function CaseStudy() {
  const { item } = Route.useLoaderData();
  const next = WORK[(WORK.findIndex((w) => w.slug === item.slug) + 1) % WORK.length];

  return (
    <SiteLayout>
      <section className="pt-36 sm:pt-44 md:pt-56 pb-14 sm:pb-20 bg-paper">
        <div className="container-edge">
          <Link
            to="/travail"
            className="eyebrow text-ink/50 hover:text-coral-deep mb-10 sm:mb-14 inline-block"
          >
            ← Travail
          </Link>
          <p className="eyebrow text-coral-deep mb-6 sm:mb-8">
            {item.category} · {item.year}
          </p>
          <h1 className="font-display text-[clamp(2.5rem,9vw,10rem)] leading-[0.92] max-w-5xl">
            {item.title}
          </h1>
          <p className="mt-8 sm:mt-10 eyebrow text-ink/55">{item.client}</p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-edge">
          <div className="relative aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/9] overflow-hidden bg-paper-warm">
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              aria-label="Lecture du film"
              className="absolute inset-0 flex items-center justify-center group"
            >
              <span className="font-display text-2xl bg-paper/95 text-ink h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-700 shadow-2xl">
                ▶
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-32 md:py-44">
        <div className="container-edge grid md:grid-cols-12 gap-12 md:gap-16">
          <aside className="md:col-span-4 space-y-8 sm:space-y-10">
            <Meta label="Client" value={item.client} />
            <Meta label="Année" value={item.year} />
            <Meta label="Catégorie" value={item.category} />
            <Meta label="Livrables" value={item.services.join(" · ")} />
            <Meta label="Format" value="16:9 · 9:16 · 1:1" />
          </aside>

          <div className="md:col-span-8 space-y-12 sm:space-y-16">
            <Block n="Brief">
              <p>{item.excerpt}</p>
            </Block>
            <Block n="Dispositif">
              <p>
                Trois jours de tournage, deux équipes en parallèle, captation
                drone 5K et caméra ARRI sur stabilisateur. Sound design original
                composé en studio partenaire.
              </p>
            </Block>
            <Block n="Résultats">
              <ul className="space-y-3">
                <li>— Diffusion multi-canal (web, salle, réseaux sociaux verticaux)</li>
                <li>— +38% de trafic qualifié sur le trimestre suivant</li>
                <li>— Sélection officielle d'un festival régional de la pub</li>
              </ul>
            </Block>
          </div>
        </div>
      </section>

      <section className="bg-paper-warm py-20 sm:py-28 md:py-36 border-t border-rule">
        <div className="container-edge flex flex-col md:flex-row md:items-end md:justify-between gap-10 md:gap-12">
          <div className="min-w-0">
            <p className="eyebrow text-coral-deep mb-5 sm:mb-6">Réalisation suivante</p>
            <Link
              to="/travail/$slug"
              params={{ slug: next.slug }}
              className="font-display text-3xl sm:text-5xl md:text-7xl leading-[0.95] hover:text-coral-deep transition-colors block"
            >
              {next.title} →
            </Link>
          </div>
          <Link
            to="/travail"
            className="eyebrow border border-ink/30 px-6 sm:px-7 py-4 hover:bg-ink hover:text-paper transition-colors self-start"
          >
            Voir tout le travail
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-ink/15 pt-4">
      <p className="eyebrow text-ink/45 mb-2">{label}</p>
      <p className="text-ink">{value}</p>
    </div>
  );
}

function Block({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow text-coral-deep mb-6">{n}</p>
      <div className="font-display text-2xl md:text-3xl leading-[1.35] text-ink/90">
        {children}
      </div>
    </div>
  );
}
