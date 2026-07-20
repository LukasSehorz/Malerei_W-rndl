import { Link } from "@tanstack/react-router";
import { Phone, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const nav = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Ablauf", href: "#ablauf" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Kontakt", href: "#kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  // Menü schließen, sobald auf Desktop-Breite gewechselt wird (verhindert
  // ein unsichtbar offenes Menü beim Drehen des Geräts).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src={logo}
            alt="Malerei Wörndle"
            width={734}
            height={300}
            className="h-9 w-auto shrink-0 sm:h-11"
          />
          <span className="hidden text-[10px] uppercase leading-tight tracking-[0.3em] text-muted-foreground sm:block">
            Malerbetrieb
            <br />
            Taufkirchen
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <a
            href="tel:08084432"
            className="flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand"
          >
            <Phone className="h-4 w-4" />
            08084 432
          </a>
          <Button asChild className="rounded-full bg-brand text-brand-foreground hover:bg-brand/90">
            <a href="#kontakt">Angebot anfragen</a>
          </Button>
        </div>

        <button
          className="-mr-2.5 rounded-md p-2.5 sm:mr-0 sm:p-0 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menü öffnen"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-base font-medium text-foreground active:bg-sand"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:08084432"
              className="flex items-center gap-2 rounded-md px-2 py-2.5 text-base font-semibold text-foreground active:bg-sand"
            >
              <Phone className="h-4 w-4" /> 08084 432
            </a>
            <Button
              asChild
              size="lg"
              className="mt-2 rounded-full bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <a href="#kontakt" onClick={() => setOpen(false)}>
                Angebot anfragen
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
