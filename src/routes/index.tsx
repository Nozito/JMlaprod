import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  WORK,
  SERVICES,
  SECTORS,
  PILLARS,
  CONTACT,
  SOURCE_IMAGES,
  LEAD_STEPS,
} from "@/lib/work-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JM La Prod — Agence audiovisuelle · Annecy & Chambéry" },
      {
        name: "description",
        content:
          "Agence de création de contenus photo et vidéo basée à Annecy & Chambéry. Vidéo corporate, publicité, live, drone DGAC, photo. Réponse en une heure.",
      },
      { property: "og:title", content: "JM La Prod — Agence audiovisuelle Savoie" },
      {
        property: "og:description",
        content:
          "Stratégie, production et diffusion : vidéo corporate, publicité, motion, live, drone, photo.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <PillarsBar />
      <Manifesto />
      <FeaturedWork />
      <ExpertisesGrid />
      <DroneCredential />
      <LeadJourney />
      <Sectors />
      <FinalCTA />
    </SiteLayout>
  );
}

/* =============================== HERO =============================== */

function Hero() {
  const [breath, setBreath] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBreath(true), 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <section className="relative pt-32 sm:pt-36 md:pt-48 pb-12 sm:pb-16 md:pb-24 bg-paper overflow-hidden">
      <div className="container-edge">

        {/* Massive editorial title – "Respirez…" is the real source tagline */}
        <div className="relative">
          <p
            className={`font-display italic text-coral-deep text-2xl sm:text-3xl md:text-5xl mb-6 sm:mb-8 md:mb-12 transition-all duration-1000 ${
              breath ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Respirez…
          </p>

          <h1 className="font-display text-[clamp(2.5rem,12vw,13rem)] leading-[0.88] tracking-tight text-ink">
            L'agence<br />
            <span className="italic text-ink/55">Made in</span> Savoie.
          </h1>

          <div className="mt-10 sm:mt-16 md:mt-24 grid md:grid-cols-12 gap-10 sm:gap-12 items-end">
            <p className="md:col-span-7 text-ink/70 text-lg sm:text-xl md:text-2xl leading-relaxed max-w-3xl font-display">
              Agence de création de contenus <em>photo</em> et <em>vidéo</em>,
              basée à Annecy et Chambéry. De la stratégie à la diffusion —
              vidéo corporate, publicité, live, drone, photo.
            </p>
            <div className="md:col-span-5 md:pl-8">
              <p className="eyebrow text-ink/45 mb-4">Notre promesse</p>
              <p className="font-display text-xl sm:text-2xl md:text-3xl text-ink leading-snug">
                Que vos idées<br />
                <span className="text-coral-deep italic">atteignent des sommets.</span>
              </p>
              <div className="mt-6 sm:mt-8 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="eyebrow inline-flex items-center justify-between gap-3 bg-ink text-paper px-5 sm:px-6 py-4 hover:bg-coral-deep transition-colors"
                >
                  <span>Demander un devis</span>
                  <span>​</span>
                </Link>
                <Link
                  to="/travail"
                  className="eyebrow inline-flex items-center justify-between gap-3 border border-ink/30 text-ink px-5 sm:px-6 py-4 hover:bg-ink hover:text-paper transition-colors"
                >
                  <span>Voir nos réalisations</span>
                  <span>​</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Showreel image – source asset */}
      <div className="container-edge mt-14 sm:mt-20 md:mt-32">
        <div className="relative aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/9] overflow-hidden bg-paper-warm group">
          <img
            src={SOURCE_IMAGES.videoCorporate}
            alt="JM La Prod — tournage en Savoie"
            className="h-full w-full object-cover transition-transform duration-[2000ms] group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
          <button
            type="button"
            aria-label="Lecture du showreel"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="font-display text-2xl bg-paper/95 text-ink h-16 w-16 sm:h-20 sm:w-20 md:h-28 md:w-28 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-700 shadow-2xl">
              ▶
            </span>
          </button>
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-paper eyebrow">
            <span>Showreel JM La Prod</span>
            <span className="hidden sm:inline">Vimeo · 1080p</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ PILLARS BAR ============================ */
/* Reprend les 3 piliers du site source : Vidéo / Photo / Digital */

function PillarsBar() {
  return (
    <section className="border-y border-rule bg-paper-warm">
      <div className="container-edge grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink/15">
        {PILLARS.map((p, i) => (
          <div
            key={p.key}
            className="py-10 md:py-14 md:px-10 first:md:pl-0 last:md:pr-0 group"
          >
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <span className="font-display text-2xl text-coral-deep">
                0{i + 1}
              </span>
              <span className="eyebrow text-ink/40 group-hover:text-ink transition-colors">
                ​
              </span>
            </div>
            <p className="font-display text-4xl sm:text-5xl md:text-6xl leading-none">
              {p.label}
            </p>
            <p className="mt-4 text-ink/60 leading-relaxed max-w-xs">{p.line}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================ MANIFESTO ============================ */

function Manifesto() {
  return (
    <section className="bg-paper py-20 sm:py-28 md:py-48">
      <div className="container-edge grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-3">
          <p className="eyebrow text-coral-deep">Manifeste — 01</p>
        </div>
        <div className="md:col-span-9">
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-ink max-w-5xl">
            JM La Prod conçoit et produit{" "}
            <span className="italic text-ink/50">de A à Z</span> votre stratégie
            de communication.
          </h2>
          <p className="mt-8 sm:mt-12 max-w-2xl text-ink/65 text-base sm:text-lg leading-relaxed">
            Un projet de film, un spot publicitaire, un shooting photo, une
            diffusion live&nbsp;? Confiez vos supports audiovisuels à notre
            équipe — concepteurs-rédacteurs, chargés de production, télépilotes
            certifiés, photographes — pour un rendu à la hauteur de votre
            marque.
          </p>
          <p className="mt-6 max-w-2xl text-ink/55 text-base leading-relaxed">
            En clair : créer des supports à forte valeur ajoutée pour faire
            agir vos cibles et obtenir le retour sur investissement espéré.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================ FEATURED WORK ============================ */

function FeaturedWork() {
  return (
    <section className="bg-paper border-t border-rule">
      <div className="container-edge py-14 sm:py-20 md:py-28 flex flex-col sm:flex-row sm:items-end justify-between gap-8 sm:gap-12">
        <div>
          <p className="eyebrow text-coral-deep mb-5 sm:mb-6">Travail — sélection</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
            Nos<br />
            <span className="italic text-ink/45">réalisations.</span>
          </h2>
        </div>
        <Link
          to="/travail"
          className="hidden md:inline-flex eyebrow items-center gap-2 text-ink/60 hover:text-coral-deep transition-colors border-b border-ink/30 pb-1"
        >
          Toutes les références <span aria-hidden>​</span>
        </Link>
      </div>

      <div className="container-edge grid md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16 sm:gap-y-24 md:gap-y-28 pb-20 sm:pb-28 md:pb-32">
        {WORK.slice(0, 4).map((w, i) => (
          <Link
            key={w.slug}
            to="/travail/$slug"
            params={{ slug: w.slug }}
            className={`group block ${i % 2 === 1 ? "md:mt-32" : ""}`}
          >
            <div className="relative overflow-hidden aspect-[4/5] bg-paper-warm">
              <img
                src={w.image}
                alt={w.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-6 sm:mt-7 flex items-baseline justify-between gap-4 sm:gap-6">
              <div className="min-w-0">
                <p className="eyebrow text-coral-deep mb-2 sm:mb-3">
                  {w.category} · {w.year}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl leading-tight group-hover:text-coral-deep transition-colors">
                  {w.title}
                </h3>
                <p className="eyebrow text-ink/45 mt-2 sm:mt-3">{w.client}</p>
              </div>
              <span className="eyebrow text-ink/40 group-hover:text-ink transition-colors shrink-0">
                Voir ​
              </span>
            </div>
          </Link>
        ))}
        <Link
          to="/travail"
          className="md:hidden eyebrow self-start inline-flex items-center gap-2 text-ink/70 hover:text-coral-deep transition-colors border-b border-ink/30 pb-1"
        >
          Toutes les références
        </Link>
      </div>
    </section>
  );
}

/* ============================ EXPERTISES GRID ============================ */

function ExpertisesGrid() {
  return (
    <section className="bg-paper-warm py-20 sm:py-28 md:py-40 border-t border-rule">
      <div className="container-edge">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 mb-12 sm:mb-16 md:mb-20">
          <div className="md:col-span-3">
            <p className="eyebrow text-coral-deep">Expertises — 02</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
              Une équipe.<br />
              <span className="italic text-ink/45">Huit expertises.</span>
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-ink/15">
          {SERVICES.map((s) => (
            <div
              key={s.n}
              className="border-b border-ink/15 sm:[&:nth-child(2n)]:border-l lg:[&:nth-child(2n)]:border-l-0 lg:[&:not(:nth-child(4n+1))]:border-l border-ink/15 py-8 sm:py-10 px-5 sm:px-6 lg:px-8 group hover:bg-ink hover:text-paper transition-colors duration-500"
            >
              <div className="flex items-baseline justify-between mb-5 sm:mb-6">
                <span className="font-display text-2xl text-coral-deep group-hover:text-coral">
                  {s.n}
                </span>
                <span className="eyebrow opacity-40 group-hover:opacity-100 transition-opacity">
                  ​
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl mb-4 sm:mb-5 leading-tight">
                {s.title}
              </h3>
              <ul className="space-y-1.5 text-sm opacity-70">
                {s.items.slice(0, 3).map((it) => (
                  <li key={it}>— {it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-start sm:justify-end">
          <Link
            to="/expertises"
            className="eyebrow inline-flex items-center gap-2 text-ink hover:text-coral-deep transition-colors border-b border-ink pb-1"
          >
            Détail des expertises <span aria-hidden>​</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================ DRONE CREDENTIAL ============================ */
/* Bloc de crédibilité basé sur le contenu réel "Pourquoi nous ?" du source */

function DroneCredential() {
  const proofs = [
    {
      n: "DGAC",
      t: "Télépilotes certifiés",
      d: "Tous nos télépilotes ont suivi la formation obligatoire certifiée DGAC et sont titulaires de la licence PPL.",
    },
    {
      n: "4K / 5K",
      t: "Matériel homologué",
      d: "Drones agréés DGAC, captation ultra haute-définition pour un rendu cinématographique.",
    },
    {
      n: "TV",
      t: "Équipe issue des chaînes",
      d: "Notre équipe live est composée de professionnels de chaînes TV. Diffusion sans coupure, liaison satellite dédiée.",
    },
    {
      n: "1h",
      t: "Réponse garantie",
      d: "Réponse à votre demande de devis sous une heure en jours ouvrés.",
    },
  ];
  return (
    <section className="bg-ink text-paper py-20 sm:py-28 md:py-40">
      <div className="container-edge">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 mb-12 sm:mb-16">
          <div className="md:col-span-3">
            <p className="eyebrow text-coral">Pourquoi nous — 03</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
              Crédibilité<br />
              <span className="italic text-paper/45">technique.</span>
            </h2>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-paper/15">
          {proofs.map((p, i) => (
            <div
              key={p.n}
              className={`py-10 md:py-14 px-5 sm:px-6 lg:px-8 border-b border-paper/15 lg:border-b-0 ${
                i !== 0 ? "lg:border-l border-paper/15" : ""
              } ${i % 2 === 1 ? "sm:border-l lg:border-l" : ""}`}
            >
              <p className="font-display text-5xl md:text-6xl text-coral leading-none">
                {p.n}
              </p>
              <p className="font-display text-2xl mt-5 sm:mt-6">{p.t}</p>
              <p className="text-paper/60 mt-3 sm:mt-4 leading-relaxed text-sm">
                {p.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ LEAD JOURNEY ============================ */
/* Reprise exacte des 6 étapes du formulaire de devis du site source */

function LeadJourney() {
  return (
    <section className="bg-paper py-20 sm:py-28 md:py-40">
      <div className="container-edge">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 mb-12 sm:mb-16 md:mb-20">
          <div className="md:col-span-3">
            <p className="eyebrow text-coral-deep">Parcours — 04</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
              De l'idée<br />
              <span className="italic text-ink/45">au master final.</span>
            </h2>
            <p className="mt-6 sm:mt-8 max-w-2xl text-ink/60 text-base sm:text-lg leading-relaxed">
              Six étapes pour qualifier votre projet, vous proposer une solution
              juste et démarrer dans les bons délais.
            </p>
          </div>
        </div>

        <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-ink/15 border border-ink/15">
          {LEAD_STEPS.map((s) => (
            <li
              key={s.n}
              className="bg-paper p-6 sm:p-7 lg:p-8 hover:bg-paper-warm transition-colors"
            >
              <p className="font-display text-2xl sm:text-3xl md:text-4xl text-coral-deep">
                {s.n}
              </p>
              <p className="mt-3 sm:mt-4 font-display text-lg sm:text-xl md:text-2xl leading-tight">
                {s.t}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-ink/15 pt-8 sm:pt-10">
          <p className="text-ink/60 max-w-xl">
            Vous pouvez aussi nous appeler directement —{" "}
            <a
              href={CONTACT.phoneMobileHref}
              className="text-ink hover:text-coral-deep transition-colors"
            >
              {CONTACT.phoneMobile}
            </a>
            .
          </p>
          <Link
            to="/contact"
            className="eyebrow inline-flex items-center gap-3 bg-ink text-paper px-6 sm:px-7 py-4 sm:py-5 hover:bg-coral-deep transition-colors"
          >
            Démarrer le brief <span aria-hidden>​</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================ SECTORS ============================ */

function Sectors() {
  return (
    <section className="bg-paper-warm py-16 sm:py-24 md:py-32 border-t border-rule overflow-hidden">
      <div className="container-edge mb-8 sm:mb-10">
        <p className="eyebrow text-ink/45">Secteurs accompagnés</p>
      </div>
      <div className="flex items-center gap-10 sm:gap-16 animate-marquee whitespace-nowrap w-max">
        {[...SECTORS, ...SECTORS].map((s, i) => (
          <span
            key={i}
            className="font-display text-3xl sm:text-4xl md:text-6xl text-ink/30 hover:text-ink transition-colors"
          >
            {s} <span className="text-coral-deep">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* ============================ FINAL CTA ============================ */

function FinalCTA() {
  return (
    <section className="bg-paper py-20 sm:py-28 md:py-44 border-t border-rule">
      <div className="container-edge text-center max-w-5xl mx-auto">
        <p className="eyebrow text-coral-deep mb-8 sm:mb-10">— 05</p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
          Un projet ?<br />
          <span className="italic text-ink/45">Réponse en une heure.</span>
        </h2>
        <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <Link
            to="/contact"
            className="eyebrow inline-flex items-center justify-center gap-3 bg-ink text-paper px-6 sm:px-8 py-4 sm:py-5 hover:bg-coral-deep transition-colors"
          >
            Demander un devis <span aria-hidden>→</span>
          </Link>
          <a
            href={CONTACT.emailHref}
            className="eyebrow inline-flex items-center justify-center gap-3 border border-ink/30 text-ink px-6 sm:px-8 py-4 sm:py-5 hover:bg-ink hover:text-paper transition-colors break-all"
          >
            {CONTACT.email}
          </a>
        </div>
        {CONTACT.phoneMobile && (
          <p className="mt-8 sm:mt-10 eyebrow text-ink/45">
            {CONTACT.phoneMobile}
          </p>
        )}
      </div>
    </section>
  );
}
