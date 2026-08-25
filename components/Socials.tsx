import { Instagram, Music2 } from 'lucide-react';
import { siteConfig } from '@/data/site';

export default function Socials() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <p className="section-label">Réseaux sociaux</p>
        <h2 className="mt-4 font-display text-5xl sm:text-6xl">Suivez Jeyna Hair.</h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-black/60">Retrouvez les nouvelles réalisations, vidéos et actualités de Jeyna Hair.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-bold text-white transition hover:bg-roseDark">
            <Instagram size={20} /> Instagram · {siteConfig.instagramHandle}
          </a>
          <a href={siteConfig.tiktok} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-black/15 bg-white px-7 py-4 text-sm font-bold transition hover:border-roseDark hover:text-roseDark">
            <Music2 size={20} /> TikTok · {siteConfig.tiktokHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
