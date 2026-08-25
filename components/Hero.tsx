import { ArrowDown, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/site';

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-24">
      <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:py-16">
        <div className="order-2 fade-up lg:order-1">
          <p className="section-label mb-5">Braids · Locks · Beauty</p>
          <h1 className="max-w-2xl font-display text-6xl leading-[.95] tracking-tight sm:text-7xl lg:text-8xl">
            Votre beauté,<br />
            <span className="text-roseDark">votre style.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-black/65 sm:text-lg">
            Bienvenue chez <strong className="text-ink">JEYNA HAIR</strong>, un espace pensé pour prendre soin de vos cheveux, créer votre style et profiter d&apos;un moment agréable.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-black/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2">
              <MapPin size={16} className="text-roseDark" /> {siteConfig.location}
            </span>
            <span className="rounded-full bg-blush px-4 py-2 font-semibold">Sans acompte</span>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#reservation" className="rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition hover:bg-roseDark">
              Prendre rendez-vous
            </a>
            <a href="#prestations" className="rounded-full border border-black/15 bg-white px-7 py-3.5 text-sm font-bold transition hover:border-roseDark hover:text-roseDark">
              Voir les tarifs
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <img src ="/images/hero.jpeg" alt="Jeyna Hair" className="rounded-2xl" />
        </div>
      </div>

      <a href="#a-propos" aria-label="Descendre" className="mx-auto mb-8 flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-black/50">
        Découvrir <ArrowDown size={15} />
      </a>
    </section>
  );
}
