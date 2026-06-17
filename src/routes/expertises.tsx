import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SERVICES } from "@/lib/work-data";

export const Route = createFileRoute("/expertises")({
  head: () => ({
    meta: [
      { title: "Expertises — JM La Prod" },
      {
        name: "description",
        content:
          "Film, live, drone, photographie, motion design, conseil. Six expertises, une équipe atelier.",
      },
      { property: "og:title", content: "Expertises — JM La Prod" },
      {
        property: "og:description",
        content: "Six métiers, une équipe atelier intégrée en Savoie.",
      },
    ],
  }),
  component: ExpertisesPage,
});

function ExpertisesPage() {
  return (
    <SiteLayout>
      <section className="pt-36 sm:pt-44 md:pt-56 pb-16 sm:pb-24 bg-paper">
        <div className="container-edge grid md:grid-cols-12 gap-10 md:gap-12 items-end">
          <div className="md:col-span-8">
            <p className="eyebrow text-coral-deep mb-8 sm:mb-10">Expertises</p>
            <h1 className="font-display text-[clamp(2.5rem,10vw,11rem)] leading-[0.9]">
              Tout, sous<br />
              <span className="italic text-ink/45">le même toit.</span>
            </h1>
          </div>
          <div className="md:col-span-4">
            <p className="text-ink/65 text-base sm:text-lg leading-relaxed">
              Pas d'agence intermédiaire, pas de sous-traitance technique. Notre
              atelier réunit conception, tournage, post-production et diffusion
              — pour une chaîne de décision courte et un master final cohérent.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        {SERVICES.map((s, i) => (
          <div
            key={s.n}
            className={`border-t border-ink/15 ${
              i === SERVICES.length - 1 ? "border-b" : ""
            }`}
          >
            <div className="container-edge py-16 sm:py-24 md:py-36 grid md:grid-cols-12 gap-10 md:gap-12 items-center">
              <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="aspect-[4/3] overflow-hidden bg-paper-warm">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-[1400ms]"
                  />
                </div>
              </div>
              <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="flex items-baseline gap-6 mb-6 sm:mb-8">
                  <span className="font-display text-3xl text-coral-deep">{s.n}</span>
                  <span className="eyebrow text-ink/40">Expertise</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-6xl leading-[0.95] mb-8 sm:mb-10">
                  {s.title}
                </h2>
                <ul className="grid sm:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-1 sm:gap-y-2 text-base sm:text-lg mb-10 sm:mb-12">
                  {s.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-baseline gap-3 border-b border-ink/10 py-3"
                    >
                      <span className="text-coral-deep text-sm">—</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="eyebrow inline-flex items-center gap-2 text-ink hover:text-coral-deep transition-colors border-b border-ink pb-1"
                >
                  Discuter de ce service ​
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-ink text-paper py-20 sm:py-32 md:py-44">
        <div className="container-edge max-w-5xl">
          <p className="eyebrow text-coral mb-8 sm:mb-10">Matériel</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl leading-[1.05] mb-12 sm:mb-16">
            Une infrastructure cinéma,<br />
            <span className="italic text-paper/55">accessible sans appel d'offres.</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-2 sm:gap-y-4 text-paper/75 text-base sm:text-lg">
            {[
              "Caméras ARRI Alexa Mini & RED Komodo",
              "Optiques sphériques & anamorphiques",
              "Drones DJI Inspire 3 (5K · DGAC)",
              "Stabilisateurs Ronin 4D, Movi Pro",
              "Régie live 6 caméras IP/SDI",
              "Studio photo permanent 80 m²",
              "Liaison satellite dédiée (live)",
              "Suite DaVinci Resolve étalonnage HDR",
            ].map((m) => (
              <p key={m} className="border-b border-paper/15 py-3 sm:py-4">
                {m}
              </p>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
