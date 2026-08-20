import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, Youtube } from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/sobre", label: "Sobre" },
  { to: "/o-que-e", label: "O que é?" },
  { to: "/codigos", label: "Códigos" },
];

export const VIDEO_URL = "https://youtu.be/mzpwtzM8ZMs";

export function Marquee({
  text,
  className = "",
  fast = false,
}: {
  text: string;
  className?: string;
  fast?: boolean;
}) {
  const items = Array.from({ length: 8 });
  return (
    <div
      className={`overflow-hidden border-y-2 border-ink bg-red py-3 ${className}`}
    >
      <div
        className={`flex w-max ${fast ? "animate-marquee-fast" : "animate-marquee"}`}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0">
            {items.map((_, i) => (
              <span
                key={i}
                className="font-display text-cream flex items-center gap-6 px-6 text-3xl whitespace-nowrap uppercase md:text-4xl"
              >
                {text}
                <span className="text-yellow">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-yellow border-ink sticky top-0 z-50 border-b-2">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link
          to="/"
          className="font-display text-ink flex items-center gap-2 text-3xl uppercase"
        >
          <span className="bg-red text-cream border-ink flex h-9 w-9 items-center justify-center rounded-full border-2 text-xl">
            L
          </span>
          Lixeira Auto
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => {
            const active = location === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`border-ink rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition-transform ${
                  active
                    ? "bg-red text-cream hard-shadow-sm"
                    : "text-ink hover:bg-cream border-transparent hover:border-ink"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <a
            href={VIDEO_URL}
            target="_blank"
            rel="noreferrer"
            className="bg-ink text-cream hard-shadow-sm border-ink ml-2 flex items-center gap-2 rounded-full border-2 px-4 py-1.5 text-sm font-semibold"
          >
            <Youtube size={16} /> Ver vídeo
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="border-ink rounded-full border-2 p-2 md:hidden"
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-ink bg-cream border-t-2 px-5 py-4 md:hidden">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="border-ink/20 block border-b py-3 text-lg font-semibold"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={VIDEO_URL}
            target="_blank"
            rel="noreferrer"
            className="block py-3 text-lg font-semibold"
          >
            Ver vídeo no YouTube
          </a>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <Marquee text="LIXEIRA AUTOMÁTICA" fast />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-yellow text-4xl uppercase">
            Lixeira Automática
          </p>
          <p className="text-cream/70 mt-3 max-w-xs text-sm">
            Projeto Arduino que abre a tampa sozinha usando sensor ultrassônico
            e servo motor. Baseado no vídeo do canal Bit a Bit.
          </p>
        </div>
        <div>
          <p className="font-display text-2xl uppercase">Navegar</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-cream/70 hover:text-yellow">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-2xl uppercase">Fonte</p>
          <a
            href={VIDEO_URL}
            target="_blank"
            rel="noreferrer"
            className="bg-yellow text-ink border-cream mt-3 inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-semibold"
          >
            <Youtube size={16} /> Bit a Bit — YouTube
          </a>
        </div>
      </div>
      <div className="border-cream/20 text-cream/50 border-t px-5 py-5 text-center text-xs">
        Feito para fins educacionais · {new Date().getFullYear()}
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-cream flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="dotted-bg border-ink border-b-2">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <span className="bg-yellow border-ink hard-shadow-sm reveal inline-block rounded-full border-2 px-4 py-1 text-xs font-bold tracking-widest uppercase">
          {kicker}
        </span>
        <h1
          className="font-display reveal mt-5 text-6xl uppercase md:text-8xl"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>
        <p
          className="text-brown reveal mt-4 max-w-2xl text-lg"
          style={{ animationDelay: "160ms" }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
