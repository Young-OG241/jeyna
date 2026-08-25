import { services } from '@/data/site';

export default function Services() {
  return (
    <section id="prestations" className="bg-blush/45 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-label">Prestations & tarifs</p>
          <h2 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">Choisissez votre style.</h2>
          <p className="mt-5 leading-7 text-black/60">Des tarifs clairs selon la longueur et le type de prestation.</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.name} className="rounded-[1.75rem] border border-black/8 bg-white p-6 shadow-soft sm:p-8">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <span className="text-xs font-bold tracking-[.16em] text-roseDark">0{index + 1}</span>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl">{service.name}</h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-black/55">{service.description}</p>
                </div>
              </div>
              <div className="mt-7 divide-y divide-black/8 border-y border-black/8">
                {service.prices.map(([label, price]) => (
                  <div key={label} className="flex items-center justify-between gap-5 py-4">
                    <span className="text-sm font-medium uppercase tracking-[.08em] text-black/65">{label}</span>
                    <span className="font-display text-xl font-semibold">{price}</span>
                  </div>
                ))}
              </div>
              {service.note && <p className="mt-5 rounded-xl bg-blush px-4 py-3 text-xs leading-5 text-black/70">{service.note}</p>}
            </article>
          ))}
        </div>

        <div className="mt-7 rounded-2xl border border-black/10 bg-ink p-5 text-center text-sm text-white/85">
          Les tarifs peuvent être précisés lors de la prise de rendez-vous selon la prestation choisie.
        </div>
      </div>
    </section>
  );
}
