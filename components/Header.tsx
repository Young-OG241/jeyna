'use client';

import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '@/data/site';

const links = [
  ['À propos', '#a-propos'],
  ['Prestations', '#prestations'],
  ['Avis', '#avis']
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#accueil" className="font-display text-2xl font-semibold tracking-[.08em]">
          JEYNA <span className="text-roseDark">HAIR</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium transition hover:text-roseDark">
              {label}
            </a>
          ))}
          <a
            href="#reservation"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-roseDark"
          >
            Prendre rendez-vous
          </a>
        </nav>

        <button
          aria-label="Ouvrir le menu"
          className="rounded-full border border-black/10 p-2 md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-black/5 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="text-sm font-medium">
                {label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setOpen(false)}
              className="rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Prendre rendez-vous
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
