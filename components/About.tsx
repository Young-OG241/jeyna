import { Coffee, HeartHandshake, Sparkles } from 'lucide-react';

const features = [
  { icon: HeartHandshake, title: 'Sans acompte', text: 'Aucun acompte demandé pour prendre votre rendez-vous.' },
  { icon: Coffee, title: 'Snacks & boissons', text: 'Des snacks et boissons sont disponibles gratuitement pendant votre rendez-vous.' },
  { icon: Sparkles, title: 'Un moment pour vous', text: 'Une expérience chaleureuse, soignée et pensée pour votre confort.' }
];

export default function About() {
  return (
    <section id="a-propos" className="bg-white py-24">
      
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1fr] lg:px-8">
         <img src ="images/about.jpeg" alt="À propos de Jeyna Hair" className="rounded-2xl" />
        <div className="flex flex-col justify-center">
          <p className="section-label">À propos</p>
          <h2 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">Plus qu&apos;une coiffure, une expérience.</h2>
          <p className="mt-6 leading-8 text-black/65">
            Bienvenue chez Jeyna Hair. Chaque rendez-vous est l&apos;occasion de créer une coiffure qui vous ressemble tout en profitant d&apos;un moment agréable et convivial.
          </p>
          <p className="mt-4 leading-8 text-black/65">
            Ici, <strong className="text-ink">aucun acompte n&apos;est demandé</strong>. Pour rendre votre passage encore plus agréable, des <strong className="text-ink">snacks et boissons sont offerts gratuitement</strong> aux clientes.
          </p>

          <div className="mt-8 grid gap-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-black/8 bg-cream p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-roseDark">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-black/60">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
