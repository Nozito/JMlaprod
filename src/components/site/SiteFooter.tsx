import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-edge pt-20 pb-16 sm:pt-28 sm:pb-20 md:pt-40 md:pb-28">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-8">
            <p className="eyebrow text-coral mb-8 sm:mb-10">Le prochain film</p>
            <h2 className="font-display text-[clamp(2.5rem,8vw,8rem)] leading-[0.95] tracking-tight">
              Parlons-en.<br />
              <span className="text-paper/45 italic">Réponse en une heure.</span>
            </h2>
            <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
              <Link
                to="/contact"
                className="eyebrow inline-flex items-center justify-center sm:justify-start gap-3 bg-paper text-ink px-6 sm:px-7 py-4 sm:py-5 hover:bg-coral hover:text-ink transition-colors"
              >
                Réserver 15 min <span aria-hidden>→</span>
              </Link>
              <a
                href="mailto:contact@jmlaprod.fr"
                className="eyebrow inline-flex items-center justify-center sm:justify-start gap-3 border border-paper/25 px-6 sm:px-7 py-4 sm:py-5 hover:bg-paper hover:text-ink transition-colors break-all"
              >
                contact@jmlaprod.fr
              </a>
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-x-6 gap-y-10 text-sm md:pt-4">
            <div>
              <p className="eyebrow text-paper/40 mb-4 sm:mb-5">Ateliers</p>
              <ul className="space-y-2 text-paper/75">
                <li>Annecy · Haute-Savoie</li>
                <li>Chambéry · Savoie</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-paper/40 mb-4 sm:mb-5">Contact</p>
              <ul className="space-y-2 text-paper/75 break-all">
                <li><a href="tel:+33782026832" className="hover:text-coral">07 82 02 68 32</a></li>
                <li><a href="mailto:contact@jmlaprod.fr" className="hover:text-coral">contact@jmlaprod.fr</a></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-paper/40 mb-4 sm:mb-5">Navigation</p>
              <ul className="space-y-2 text-paper/75">
                <li><Link to="/travail">Travail</Link></li>
                <li><Link to="/expertises">Expertises</Link></li>
                <li><Link to="/studio">Studio</Link></li>
                <li><Link to="/contact">Devis</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-paper/40 mb-4 sm:mb-5">Suivez</p>
              <ul className="space-y-2 text-paper/75">
                <li><a href="https://vimeo.com" target="_blank" rel="noreferrer">Vimeo</a></li>
                <li><a href="#" rel="noreferrer">Instagram</a></li>
                <li><a href="#" rel="noreferrer">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-edge py-6 sm:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-paper/40">
          <p>© {new Date().getFullYear()} JM La Prod — Tous droits réservés.</p>
          <p className="eyebrow">Made in Savoie · Depuis 2014</p>
        </div>
      </div>
    </footer>
  );
}
