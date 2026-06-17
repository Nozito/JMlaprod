import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  BUDGETS,
  CONTACT,
  LEAD_STEPS,
  NEEDS,
  VIDEO_TYPES,
} from "@/lib/work-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Demande de devis — JM La Prod" },
      {
        name: "description",
        content:
          "Démarrez votre projet vidéo, photo ou live avec JM La Prod. Réponse en une heure. Devis personnalisé en 6 étapes.",
      },
      { property: "og:title", content: "Demande de devis — JM La Prod" },
      {
        property: "og:description",
        content: "Parcours en 6 étapes : besoin, solution, délai, brief, budget, confirmation.",
      },
    ],
  }),
  component: ContactPage,
});

type FormState = {
  needs: string[];
  videoTypes: string[];
  photoLocation: string;
  description: string;
  deadline: string;
  callDate: string;
  callTime: string;
  budget: string;
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
};

const INITIAL: FormState = {
  needs: [],
  videoTypes: [],
  photoLocation: "",
  description: "",
  deadline: "",
  callDate: "",
  callTime: "",
  budget: "",
  firstName: "",
  lastName: "",
  company: "",
  email: "",
  phone: "",
};

function ContactPage() {
  const [step, setStep] = useState(0); // 0..5
  const [form, setForm] = useState<FormState>(INITIAL);
  const [sent, setSent] = useState(false);

  const total = LEAD_STEPS.length;
  const progress = ((step + 1) / total) * 100;

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const toggleArr = (k: "needs" | "videoTypes", v: string) =>
    setForm((f) => ({
      ...f,
      [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v],
    }));

  const canNext = () => {
    switch (step) {
      case 0:
        return form.needs.length > 0;
      case 1:
        return form.description.trim().length > 5;
      case 2:
        return form.deadline.trim().length > 0;
      case 3:
        return form.callDate.length > 0 && form.callTime.length > 0;
      case 4:
        return form.budget.length > 0;
      case 5:
        return (
          form.firstName.trim() &&
          form.lastName.trim() &&
          /\S+@\S+\.\S+/.test(form.email) &&
          form.phone.trim().length >= 6
        );
    }
  };

  const next = () => {
    if (step < total - 1) setStep((s) => s + 1);
    else setSent(true);
  };
  const back = () => step > 0 && setStep((s) => s - 1);

  return (
    <SiteLayout>
      {/* Hero ------------------------------------------------------------- */}
      <section className="pt-32 sm:pt-40 md:pt-52 pb-12 sm:pb-16 bg-paper">
        <div className="container-edge grid md:grid-cols-12 gap-10 md:gap-12 items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-coral-deep mb-6 sm:mb-8">Demande de devis</p>
            <h1 className="font-display text-[clamp(2.5rem,10vw,10rem)] leading-[0.9]">
              Parlons<br />
              <span className="italic text-ink/45">de votre projet.</span>
            </h1>
            <p className="mt-8 sm:mt-10 max-w-xl text-ink/65 text-base sm:text-lg leading-relaxed">
              Six étapes pour cadrer ensemble votre besoin, vous proposer la
              solution juste et fixer un rendez-vous. Réponse garantie en une
              heure en jours ouvrés.
            </p>
          </div>
          <aside className="md:col-span-5 space-y-5 sm:space-y-6 w-full">
            <ContactBlock
              label="Mobile"
              value={CONTACT.phoneMobile}
              href={CONTACT.phoneMobileHref}
            />
            <ContactBlock
              label="Email"
              value={CONTACT.email}
              href={CONTACT.emailHref}
            />
            <div className="border-t border-ink/15 pt-5">
              <p className="eyebrow text-ink/45 mb-3">Ateliers</p>
              <p className="font-display text-lg sm:text-xl leading-snug">
                Annecy · Haute-Savoie<br />
                Chambéry · Savoie
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Stepper ---------------------------------------------------------- */}
      <section className="bg-paper-warm border-t border-rule">
        <div className="container-edge py-10 md:py-14">
          {/* Progress */}
          <div className="flex items-center justify-between mb-6 eyebrow text-ink/55">
            <span>
              Étape {String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            {!sent && (
              <span className="hidden md:block">
                {LEAD_STEPS[step].t}
              </span>
            )}
          </div>
          <div className="h-px bg-ink/10 mb-10 overflow-hidden">
            <div
              className="h-full bg-coral-deep transition-all duration-500"
              style={{ width: `${sent ? 100 : progress}%` }}
            />
          </div>

          {/* Step tabs */}
          {!sent && (
            <ol className="hidden md:grid grid-cols-6 gap-2 mb-14">
              {LEAD_STEPS.map((s, i) => {
                const active = i === step;
                const done = i < step;
                return (
                  <li
                    key={s.n}
                    className={`border-t-2 pt-3 transition-colors ${
                      active
                        ? "border-coral-deep text-ink"
                        : done
                        ? "border-ink/60 text-ink/70"
                        : "border-ink/15 text-ink/40"
                    }`}
                  >
                    <p className="eyebrow">{s.n}</p>
                    <p className="font-display text-base mt-1">{s.t}</p>
                  </li>
                );
              })}
            </ol>
          )}

          {/* Form area */}
          {sent ? (
            <ConfirmationView />
          ) : (
            <div className="min-h-[480px] py-10">
              {step === 0 && (
                <Step title="Quel est votre besoin ?" hint="Plusieurs choix possibles.">
                  <ChipGroup
                    options={NEEDS}
                    selected={form.needs}
                    onToggle={(v) => toggleArr("needs", v)}
                  />
                </Step>
              )}

              {step === 1 && (
                <Step title="Notre solution" hint="Précisez la prestation attendue.">
                  {form.needs.includes("Une ou plusieurs vidéos") && (
                    <div className="mb-8">
                      <p className="eyebrow text-ink/55 mb-4">Type de vidéo</p>
                      <ChipGroup
                        options={VIDEO_TYPES}
                        selected={form.videoTypes}
                        onToggle={(v) => toggleArr("videoTypes", v)}
                      />
                    </div>
                  )}
                  {form.needs.includes("Des photographies") && (
                    <div className="mb-8">
                      <p className="eyebrow text-ink/55 mb-4">Photographie</p>
                      <RadioGroup
                        name="photoLocation"
                        options={["Dans notre studio", "Lors d'un événement ou dans vos locaux", "Autre"]}
                        value={form.photoLocation}
                        onChange={(v) => update("photoLocation", v)}
                      />
                    </div>
                  )}
                  <div>
                    <p className="eyebrow text-ink/55 mb-4">Décrivez votre projet</p>
                    <textarea
                      rows={5}
                      placeholder="Contexte, objectifs, cible, ton, contraintes…"
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      className="contact-input resize-none"
                    />
                  </div>
                </Step>
              )}

              {step === 2 && (
                <Step
                  title="Quel est votre délai ?"
                  hint="Date de livraison souhaitée pour votre prestation."
                >
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={(e) => update("deadline", e.target.value)}
                    className="contact-input max-w-sm"
                  />
                </Step>
              )}

              {step === 3 && (
                <Step
                  title="Prise de brief"
                  hint="Fixons un rendez-vous téléphonique, idéalement dans les 48 heures."
                >
                  <div className="grid sm:grid-cols-2 gap-6 max-w-xl">
                    <div>
                      <label className="eyebrow text-ink/55 mb-3 block">Date</label>
                      <input
                        type="date"
                        value={form.callDate}
                        onChange={(e) => update("callDate", e.target.value)}
                        className="contact-input"
                      />
                    </div>
                    <div>
                      <label className="eyebrow text-ink/55 mb-3 block">Heure</label>
                      <input
                        type="time"
                        value={form.callTime}
                        onChange={(e) => update("callTime", e.target.value)}
                        className="contact-input"
                      />
                    </div>
                  </div>
                </Step>
              )}

              {step === 4 && (
                <Step
                  title="Quel est votre budget ?"
                  hint="Une fourchette indicative nous aide à proposer la solution juste."
                >
                  <RadioGroup
                    name="budget"
                    options={BUDGETS}
                    value={form.budget}
                    onChange={(v) => update("budget", v)}
                    columns
                  />
                </Step>
              )}

              {step === 5 && (
                <Step title="Vos coordonnées" hint="Pour vous recontacter sous une heure.">
                  <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
                    <input
                      placeholder="Prénom *"
                      value={form.firstName}
                      onChange={(e) => update("firstName", e.target.value)}
                      className="contact-input"
                    />
                    <input
                      placeholder="Nom *"
                      value={form.lastName}
                      onChange={(e) => update("lastName", e.target.value)}
                      className="contact-input"
                    />
                    <input
                      placeholder="Société"
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                      className="contact-input sm:col-span-2"
                    />
                    <input
                      type="email"
                      placeholder="Email professionnel *"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className="contact-input"
                    />
                    <input
                      type="tel"
                      placeholder="Téléphone *"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className="contact-input"
                    />
                  </div>
                  <p className="text-xs text-ink/50 mt-8 max-w-md">
                    En envoyant ce formulaire, vous acceptez d'être recontacté(e)
                    par l'équipe JM La Prod.
                  </p>
                </Step>
              )}

              {/* Nav */}
              <div className="mt-10 sm:mt-14 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-6 border-t border-ink/15 pt-8">
                <button
                  type="button"
                  onClick={back}
                  disabled={step === 0}
                  className="eyebrow text-ink/55 hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-left"
                >
                  ← Précédent
                </button>
                <button
                  type="button"
                  onClick={next}
                  disabled={!canNext()}
                  className="eyebrow inline-flex items-center justify-center gap-3 bg-ink text-paper px-6 sm:px-8 py-4 sm:py-5 hover:bg-coral-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {step === total - 1 ? "Envoyer la demande" : "Suivant"} →
                </button>
              </div>
            </div>
          )}

          <style>{`
            .contact-input {
              width: 100%;
              background: transparent;
              border: 0;
              border-bottom: 1px solid color-mix(in oklch, var(--ink) 22%, transparent);
              padding: 1rem 0;
              font-family: var(--font-sans);
              font-size: 1.0625rem;
              color: var(--ink);
              outline: none;
              transition: border-color .2s ease;
            }
            .contact-input::placeholder { color: color-mix(in oklch, var(--ink) 42%, transparent); }
            .contact-input:focus { border-color: var(--coral-deep); }
          `}</style>
        </div>
      </section>
    </SiteLayout>
  );
}

/* ----------------------------- Sub-components ----------------------------- */

function Step({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="animate-fade-up">
      <h2 className="font-display text-3xl sm:text-4xl md:text-6xl leading-[0.95] mb-3 sm:mb-4">
        {title}
      </h2>
      {hint && <p className="text-ink/55 max-w-xl mb-8 sm:mb-10 text-sm sm:text-base">{hint}</p>}
      {children}
    </div>
  );
}

function ChipGroup({
  options,
  selected,
  onToggle,
}: {
  options: readonly string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            onClick={() => onToggle(o)}
            className={`eyebrow inline-flex items-center gap-2 border px-5 py-3 transition-colors ${
              on
                ? "bg-ink text-paper border-ink"
                : "border-ink/25 text-ink hover:bg-ink hover:text-paper"
            }`}
          >
            {on ? "✓ " : ""}
            {o}
          </button>
        );
      })}
    </div>
  );
}

function RadioGroup({
  name,
  options,
  value,
  onChange,
  columns,
}: {
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  columns?: boolean;
}) {
  return (
    <div
      className={
        columns
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
          : "flex flex-wrap gap-2"
      }
    >
      {options.map((o) => {
        const on = value === o;
        return (
          <label
            key={o}
            className={`eyebrow inline-flex items-center gap-3 border px-5 py-3 cursor-pointer transition-colors ${
              on
                ? "bg-coral-deep text-paper border-coral-deep"
                : "border-ink/25 text-ink hover:border-ink"
            }`}
          >
            <input
              type="radio"
              name={name}
              checked={on}
              onChange={() => onChange(o)}
              className="sr-only"
            />
            {on ? "● " : "○ "}
            {o}
          </label>
        );
      })}
    </div>
  );
}

function ConfirmationView() {
  return (
    <div className="text-center py-16 sm:py-24 md:py-32 animate-fade-up">
      <p className="eyebrow text-coral-deep mb-6 sm:mb-8">Demande envoyée</p>
      <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[0.95]">
        Merci.<br />
        <span className="italic text-ink/45">Réponse en une heure.</span>
      </h2>
      <p className="mt-8 sm:mt-10 max-w-xl mx-auto text-ink/60 text-base sm:text-lg leading-relaxed">
        Notre équipe analyse votre brief et vous recontacte au numéro indiqué,
        en jours ouvrés, dans l'heure qui suit.
      </p>
      <div className="mt-8 sm:mt-10 eyebrow text-ink/45 break-all">
        {CONTACT.phoneMobile} · {CONTACT.email}
      </div>
    </div>
  );
}

function ContactBlock({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const body = (
    <p className="font-display text-xl sm:text-2xl md:text-3xl leading-tight break-all">{value}</p>
  );
  return (
    <div className="border-t border-ink/15 pt-4">
      <p className="eyebrow text-ink/45 mb-3">{label}</p>
      {href ? (
        <a href={href} className="hover:text-coral-deep transition-colors">
          {body}
        </a>
      ) : (
        body
      )}
    </div>
  );
}
