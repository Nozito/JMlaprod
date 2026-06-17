import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import portraitAsset from "@/assets/source/studio-portrait.jpg.asset.json";
import logoAsset from "@/assets/source/logo-jmlaprod.png.asset.json";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Studio — JM La Prod" },
      {
        name: "description",
        content:
          "Un atelier basé à Annecy et Chambéry. Rencontrez l'équipe, lisez notre manifeste.",
      },
      { property: "og:title", content: "Studio — JM La Prod" },
      {
        property: "og:description",
        content: "L'équipe, le manifeste et les valeurs de JM La Prod.",
      },
    ],
  }),
  component: StudioPage,
});

const TEAM = [
  { name: "Jérôme Mittler", role: "Fondateur · Média-training" },
  { name: "Directeur de production", role: "Pilotage projets" },
  { name: "Concepteur-rédacteur", role: "Écriture & storyboard" },
  { name: "Chargé de production vidéo", role: "Tournage & coordination" },
  { name: "Chef opérateur", role: "Image & lumière" },
  { name: "Monteur · Étalonneur", role: "Post-production" },
  { name: "Motion designer", role: "Animation 2D / 3D" },
  { name: "Télépilote drone", role: "Certifié DGAC · PPL" },
];

export default function StudioPage() {
  return (
    <SiteLayout>
      <section className="pt-36 sm:pt-44 md:pt-56 pb-16 sm:pb-24 bg-paper">
        <div className="container-edge grid md:grid-cols-12 gap-12 md:gap-16 items-end">
          <div className="md:col-span-7">
            <img
              src={logoAsset.url}
              alt="JM La Prod"
              className="h-10 sm:h-12 md:h-14 w-auto mb-8 sm:mb-10 opacity-90"
              loading="eager"
            />
            <p className="eyebrow text-coral-deep mb-8 sm:mb-10">Studio · Annecy / Chambéry</p>
            <h1 className="font-display text-[clamp(2.5rem,10vw,11rem)] leading-[0.9]">
              L'agence<br />
              <span className="italic text-ink/45">Made in Savoie.</span>
            </h1>
            <p className="mt-8 sm:mt-10 max-w-md text-ink/65 text-base sm:text-lg leading-relaxed">
              Une équipe, deux ateliers — Annecy et Chambéry. Concepteurs-rédacteurs,
              chargés de production, télépilotes certifiés DGAC, photographes,
              monteurs et motion designers, réunis sous une même direction.
            </p>
          </div>
          <div className="md:col-span-5 aspect-[4/5] relative overflow-hidden bg-paper-warm w-full">
            <img
              src={portraitAsset.url}
              alt="Jérôme Mittler — JM La Prod"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 sm:py-24 md:py-32">
        <div className="container-edge">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 sm:mb-10 gap-6 sm:gap-8">
            <div>
              <p className="eyebrow text-coral mb-3 sm:mb-4">Showreel</p>
              <h2 className="font-display text-paper text-3xl sm:text-4xl md:text-6xl leading-[1]">
                Une année <span className="italic text-paper/55">en images.</span>
              </h2>
            </div>
            <p className="text-paper/60 max-w-sm text-sm sm:text-base">
              Captations, films corporate, motion design et live — un aperçu de ce que
              nous produisons depuis nos ateliers savoyards.
            </p>
          </div>
          <div className="relative aspect-video w-full overflow-hidden bg-black ring-1 ring-paper/10">
            <iframe
              src="https://player.vimeo.com/video/854623295?autoplay=1&muted=1&loop=1&autopause=0&background=0&title=0&byline=0&portrait=0"
              title="JM La Prod — Showreel"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 sm:py-40 md:py-56 border-t border-rule">
        <div className="container-edge grid md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-3">
            <p className="eyebrow text-coral-deep">Manifeste</p>
          </div>
          <div className="md:col-span-9 space-y-10 sm:space-y-12 font-display text-2xl sm:text-3xl md:text-5xl leading-[1.15]">
            <p>
              <span className="text-coral-deep">—</span> JM La Prod conçoit et
              produit <em>de A à Z</em> votre stratégie de communication.
            </p>
            <p className="text-ink/55 italic">
              Notre promesse : que vos idées atteignent des sommets.
            </p>
            <p>
              <span className="text-coral-deep">—</span> Créer des supports à
              forte valeur ajoutée pour faire agir vos cibles et obtenir le
              retour sur investissement espéré.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper-warm py-20 sm:py-32 md:py-44 border-t border-rule">
        <div className="container-edge">
          <p className="eyebrow text-coral-deep mb-12 sm:mb-16">L'équipe</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-t border-ink/15">
            {TEAM.map((m, i) => (
              <div
                key={m.name}
                className={`p-8 sm:p-10 border-b border-ink/15 ${
                  i % 4 !== 3 ? "md:border-r" : ""
                } ${i % 2 !== 1 ? "sm:border-r md:border-r" : ""}`}
              >
                <div className="aspect-square bg-ink/5 mb-6 sm:mb-8" />
                <p className="font-display text-xl sm:text-2xl leading-tight">{m.name}</p>
                <p className="eyebrow text-ink/55 mt-2 sm:mt-3">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-32 md:py-44">
        <div className="container-edge max-w-4xl text-center">
          <p className="eyebrow text-coral-deep mb-8 sm:mb-10">Travailler ensemble</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[1] mb-10 sm:mb-12">
            Un film à faire ?<br />
            <span className="italic text-ink/45">Passez à l'atelier.</span>
          </h2>
          <Link
            to="/contact"
            className="eyebrow inline-flex items-center gap-3 bg-ink text-paper px-6 sm:px-7 py-4 sm:py-5 hover:bg-coral-deep transition-colors"
          >
            Prendre rendez-vous ​
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
