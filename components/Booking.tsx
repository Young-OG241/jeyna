'use client';

import { CalendarDays, MessageCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { services, siteConfig } from '@/data/site';

export default function Booking() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '');
    const service = String(form.get('service') || '');
    const date = String(form.get('date') || '');
    const message = String(form.get('message') || '');
    const text = `Bonjour Jeyna Hair, je souhaite prendre rendez-vous.%0A%0ANom : ${encodeURIComponent(name)}%0APrestation : ${encodeURIComponent(service)}%0ADate souhaitée : ${encodeURIComponent(date)}%0AMessage : ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, '_blank');
    setSent(true);
  }

  return (
    <section id="reservation" className="bg-ink py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <p className="section-label !text-rose">Réservation</p>
          <h2 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">Prête pour votre prochaine coiffure ?</h2>
          <p className="mt-6 max-w-lg leading-7 text-white/65">Remplissez le formulaire et votre demande sera préparée pour WhatsApp. Aucun acompte n&apos;est demandé.</p>
          <div className="mt-8 flex items-center gap-3 text-sm text-white/75">
            <CalendarDays className="text-rose" size={20} /> Réservation simple et rapide
          </div>
          {sent && <p className="mt-5 rounded-xl bg-white/10 p-4 text-sm text-white/80">Votre demande est prête. Si WhatsApp ne s&apos;ouvre pas, vérifiez le numéro dans <code>data/site.ts</code>.</p>}
        </div>

        <form onSubmit={handleSubmit} className="rounded-[2rem] bg-white p-6 text-ink shadow-soft sm:p-8">
          <div className="grid gap-5">
            <label className="text-sm font-semibold">Nom complet
              <input required name="name" className="mt-2 w-full rounded-xl border border-black/10 bg-cream px-4 py-3 outline-none transition focus:border-rose" placeholder="Votre nom" />
            </label>
            <label className="text-sm font-semibold">Prestation
              <select required name="service" className="mt-2 w-full rounded-xl border border-black/10 bg-cream px-4 py-3 outline-none focus:border-rose">
                <option value="">Choisir une prestation</option>
                {services.map((service) => <option key={service.name}>{service.name}</option>)}
              </select>
            </label>
            <label className="text-sm font-semibold">Date souhaitée
              <input required type="date" name="date" className="mt-2 w-full rounded-xl border border-black/10 bg-cream px-4 py-3 outline-none focus:border-rose" />
            </label>
            <label className="text-sm font-semibold">Message
              <textarea name="message" rows={4} className="mt-2 w-full resize-none rounded-xl border border-black/10 bg-cream px-4 py-3 outline-none focus:border-rose" placeholder="Longueur, nombre de locks, question..." />
            </label>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-bold text-white transition hover:bg-roseDark">
              <MessageCircle size={19} /> Envoyer sur WhatsApp
            </button>
            <p className="text-center text-xs text-black/45">Pas d&apos;acompte demandé · Snacks & boissons offerts</p>
          </div>
        </form>
      </div>
    </section>
  );
}
