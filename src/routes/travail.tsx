import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { WORK } from "@/lib/work-data";

export const Route = createFileRoute("/travail")({
  head: () => ({
    meta: [
      { title: "Travail — JM La Prod" },
      {
        name: "description",
        content:
          "Sélection de films, campagnes, lives et reportages produits par JM La Prod entre 2023 et 2025.",
      },
      { property: "og:title", content: "Travail — JM La Prod" },
      {
        property: "og:description",
        content: "Films de marque, publicité, live, drone, photographie.",
      },
    ],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  return (
    <SiteLayout>
      <section className="pt-36 sm:pt-44 md:pt-56 pb-16 sm:pb-24 bg-paper">
        <div className="container-edge grid md:grid-cols-12 gap-10 md:gap-12 items-end">
          <div className="md:col-span-9">
            <p className="eyebrow text-coral-deep mb-8 sm:mb-10">&zwnj;</p>
            <h1 className="font-display text-[clamp(2.75rem,11vw,11rem)] leading-[0.9]">
              Le travail<br />
              <span className="italic text-ink/45">d'abord.</span>
            </h1>
          </div>
          <div className="md:col-span-3">
            <p className="text-ink/60 text-base sm:text-lg leading-relaxed max-w-sm">
              Une sélection volontairement courte : nous montrons ce dont nous
              sommes fiers, pas tout ce que nous savons faire.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-28 sm:pb-36 md:pb-44 bg-paper">
        <div className="container-edge space-y-24 sm:space-y-40 md:space-y-56">
          {WORK.map((w, i) => (
            <Link
              key={w.slug}
              to="/travail/$slug"
              params={{ slug: w.slug }}
              className="group block"
            >
              <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-end">
                <div
                  className={`md:col-span-8 ${i % 2 === 1 ? "md:order-2" : ""}`}
                >
                  <div className="relative overflow-hidden aspect-[16/10] bg-paper-warm">
                    <img
                      src={w.image}
                      alt={w.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className={`md:col-span-4 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <p className="eyebrow text-coral-deep mb-4 sm:mb-5">
                    {String(i + 1).padStart(2, "0")} · {w.category}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight group-hover:text-coral-deep transition-colors">
                    {w.title}
                  </h2>
                  <p className="eyebrow text-ink/55 mt-4 sm:mt-5">
                    {w.client} · {w.year}
                  </p>
                  <p className="mt-6 sm:mt-7 text-ink/70 leading-relaxed">
                    {w.excerpt}
                  </p>
                  <div className="mt-6 sm:mt-8 flex flex-wrap gap-2">
                    {w.services.map((s) => (
                      <span
                        key={s}
                        className="eyebrow border border-ink/20 px-3 py-1.5 text-ink/65"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
