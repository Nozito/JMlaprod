import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logoAsset from "@/assets/source/logo-jmlaprod.png.asset.json";

const NAV = [
  { to: "/travail", label: "Travail" },
  { to: "/expertises", label: "Expertises" },
  { to: "/studio", label: "Studio" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "backdrop-blur-xl bg-paper/85 border-b border-rule"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div
        className={`container-edge flex items-center justify-between transition-[height] duration-500 ${
          scrolled ? "h-14 md:h-20" : "h-16 md:h-24"
        }`}
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center group shrink-0"
          aria-label="JM La Prod — Accueil"
        >
          <img
            src={logoAsset.url}
            alt="JM La Prod"
            className={`w-auto object-contain transition-all duration-500 group-hover:opacity-80 ${
              scrolled ? "h-7 md:h-10" : "h-9 md:h-12"
            }`}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-10 lg:gap-12">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="eyebrow relative py-2 text-ink/60 hover:text-ink transition-colors group"
              activeProps={{ className: "eyebrow relative py-2 text-ink" }}
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`pointer-events-none absolute left-0 right-0 -bottom-0.5 h-px bg-coral-deep origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </>
              )}
            </Link>
          ))}
          <Link
            to="/contact"
            className="eyebrow group inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 hover:bg-coral-deep transition-colors"
          >
            Devis · Réponse 1h
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              ​
            </span>
          </Link>
        </nav>

        <button
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-px w-6 bg-ink transition-all duration-300 ${
              open ? "translate-y-[3px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-ink transition-all duration-300 ${
              open ? "-translate-y-[3px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile overlay menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-16 bottom-0 bg-paper transition-all duration-500 overflow-y-auto ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="container-edge flex flex-col py-8 gap-1">
          {NAV.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="font-display text-4xl sm:text-5xl text-ink border-b border-rule py-4 sm:py-5 hover:text-coral-deep transition-colors flex items-baseline justify-between"
              activeProps={{
                className:
                  "font-display text-4xl sm:text-5xl text-coral-deep border-b border-rule py-4 sm:py-5 flex items-baseline justify-between",
              }}
            >
              <span>{item.label}</span>
              <span className="eyebrow text-ink/40">
                {String(i + 1).padStart(2, "0")}
              </span>
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="eyebrow mt-8 inline-flex items-center justify-center gap-3 bg-ink text-paper px-6 py-5 hover:bg-coral-deep transition-colors"
          >
            Devis · Réponse 1h <span aria-hidden>​</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
