import { Star } from 'lucide-react';
import { reviews } from '@/data/site';

export default function Reviews() {
  return (
    <section id="avis" className="bg-blush/45 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="section-label">Avis clientes</p>
          <h2 className="mt-4 font-display text-5xl sm:text-6xl">Elles parlent de leur expérience.</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-black/60">Les exemples ci-dessous peuvent être remplacés par les vrais avis de vos clientes.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <article key={index} className="rounded-[1.5rem] bg-white p-7 shadow-soft">
              <div className="flex gap-1 text-roseDark" aria-label="5 étoiles">
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} fill="currentColor" />)}
              </div>
              <p className="mt-5 font-display text-2xl leading-snug">“{review.text}”</p>
              <p className="mt-5 text-sm font-bold uppercase tracking-[.12em] text-black/45">— {review.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
