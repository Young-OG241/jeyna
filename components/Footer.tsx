import { Instagram, MapPin, Music2 } from 'lucide-react';
import { siteConfig } from '@/data/site';

export default function Footer() {
  return (
    <footer className="bg-white px-5 py-12 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-black/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl tracking-[.08em]">JEYNA HAIR</p>
          <p className="mt-2 text-sm text-black/55">{siteConfig.tagline}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-black/60"><MapPin size={15} /> {siteConfig.location}</p>
        </div>
        <div className="flex gap-3">
          <a aria-label="Instagram" href={siteConfig.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-black/10 p-3 transition hover:border-roseDark hover:text-roseDark"><Instagram size={18} /></a>
          <a aria-label="TikTok" href={siteConfig.tiktok} target="_blank" rel="noreferrer" className="rounded-full border border-black/10 p-3 transition hover:border-roseDark hover:text-roseDark"><Music2 size={18} /></a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl text-xs text-black/40">© {new Date().getFullYear()} Jeyna Hair. Tous droits réservés.</p>
    </footer>
  );
}
