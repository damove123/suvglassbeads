import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Sparkles, History, Gem } from 'lucide-react';

const TIMELINE = [
  {
    era: "Anni '40",
    title: 'La fondazione di Umberto Scognamiglio',
    text: "Negli anni Quaranta Umberto Scognamiglio fonda a Venezia SUV (Scognamiglio Umberto Venezia) con la missione di tramandare l'antico sapere dei maestri perlèri veneziani e valorizzare le preziose canne di vetro di Murano.",
  },
  {
    era: 'Seconda Generazione',
    title: 'Il testimone a Oscar Sito',
    text: "L'attività passa al genero Oscar Sito, figura di riferimento che custodisce la tradizione artigianale diventando guida professionale e umana per il figlio Salvatore.",
  },
  {
    era: 'Fino al 2022',
    title: 'Salvatore Sito e Antonella Rossi',
    text: "Per decenni alla guida della produzione artigianale, Salvatore Sito e Antonella Rossi hanno dato vita a collezioni inimitabili di perle a lume fino al 2022, anno della chiusura dell'attività produttiva.",
  },
  {
    era: 'Oggi',
    title: "Il Museo e l'Atelier con Nicolò",
    text: "L'eredità di famiglia prosegue oggi su due binari: lo storico laboratorio di Cannaregio trasformato in museo privato per visite e corsi, e l'Atelier in Salizada dei Greci gestito dal figlio Nicolò.",
  },
];

const BEAD_TYPES = [
  'Perle Millefiori',
  'Perle a Mosaico',
  'Doppiocono (King Beads)',
  'Perle Esagonali',
  'Perle Tubolari',
  'Perle a Gomito',
  'Cabochon',
  'Componenti per Gioielli',
];

export const StoriaPage: React.FC = () => {
  return (
    <div className="bg-[#FAF8F5]">
      {/* INTESTAZIONE EDITORIALE */}
      <section className="border-b border-[#B89758]/20 bg-[#F3EFE8] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B89758]">
            Chi Siamo &amp; Storia
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-tight text-[#1F1D1D] sm:text-6xl">
            Una Storia di Famiglia dal 1940
          </h1>
          <div className="gold-rule mx-auto my-7 max-w-xs" />
          <p className="text-base leading-relaxed text-[#5C5555] sm:text-lg">
            Dietro l&apos;acronimo <strong className="text-[#1F1D1D]">SUV</strong> —{' '}
            <em>Scognamiglio Umberto Venezia</em> — si racchiude oltre ottant&apos;anni di
            passione per le perle di vetro lavorate a lume e per una scorta irripetibile di
            vetro di Murano d&apos;epoca.
          </p>
        </div>
      </section>

      {/* CAPITOLO 1: TIMELINE FAMILIARE */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#6E1E2A]">
              <History className="h-4 w-4 text-[#B89758]" />
              Capitolo I
            </span>
            <h2 className="font-serif text-3xl font-medium text-[#1F1D1D] sm:text-5xl">
              L&apos;eredità dei maestri perlèri veneziani
            </h2>
            <p className="text-base leading-relaxed text-[#5C5555]">
              Quella di SUV Venetian Beads è una storia di legami familiari, gesti tramandati
              al banco del lume e profondo rispetto per una delle arti più antiche di Venezia.
            </p>
            <div className="overflow-hidden rounded-2xl border border-[#B89758]/30 shadow-md">
              <img
                src="/images/museo-laboratorio.jpg"
                alt="Lo storico laboratorio di lavorazione a lume SUV a Venezia"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Timeline */}
          <div className="relative pl-6 sm:pl-10 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-[#B89758] before:via-[#6E1E2A]/60 before:to-[#B89758]/30">
            <div className="space-y-10">
              {TIMELINE.map((step) => (
                <div
                  key={step.era}
                  className="relative rounded-2xl border border-[#B89758]/25 bg-white p-7 shadow-[0_6px_24px_rgba(31,29,29,0.04)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[41px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#FAF8F5] bg-[#6E1E2A] ring-2 ring-[#B89758]/50"
                  />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89758]">
                    {step.era}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#1F1D1D] sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5555] sm:text-[0.96rem]">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAPITOLO 2: IL VALORE DEL VETRO D'EPOCA */}
      <section className="border-t border-[#B89758]/20 bg-[#F3EFE8] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#6E1E2A]">
                <Sparkles className="h-4 w-4 text-[#B89758]" />
                Capitolo II
              </span>
              <h2 className="font-serif text-3xl font-medium text-[#1F1D1D] sm:text-5xl">
                Il valore del vetro d&apos;epoca
              </h2>
              <p className="text-base leading-relaxed text-[#5C5555]">
                L&apos;unicità delle perle SUV nasce dall&apos;uso di una preziosa scorta di{' '}
                <strong className="text-[#1F1D1D]">
                  canne di vetro di Murano e murrine millefiori originali degli anni &apos;30
                  e &apos;40
                </strong>
                , affiancate dalle rarissime{' '}
                <strong className="text-[#1F1D1D]">vette Firenze</strong> (sottili bacchette
                vitree multicolore).
              </p>
              <p className="text-base leading-relaxed text-[#5C5555]">
                Modellato <strong className="text-[#1F1D1D]">a lume (alla fiamma)</strong>,
                questo vetro storico ha dato vita a creazioni ispirate alle celebri{' '}
                <em>trade beads</em> veneziane — le storiche perle da scambio che nei secoli
                hanno viaggiato da Venezia verso ogni continente. Ogni pezzo già realizzato
                nel laboratorio di famiglia è oggi destinato alla vendita presso
                l&apos;Atelier di Salizada dei Greci.
              </p>

              <div className="pt-2">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6E1E2A]">
                  <Gem className="h-4 w-4 text-[#B89758]" />
                  Le forme storiche della nostra produzione
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {BEAD_TYPES.map((type) => (
                    <span
                      key={type}
                      className="rounded-full border border-[#B89758]/40 bg-white px-4 py-1.5 text-xs font-medium text-[#1F1D1D]"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#B89758]/30 shadow-lg">
                <img
                  src="/images/vette-firenze-canne.jpg"
                  alt="Canne di vetro di Murano d'epoca anni '30 e '40 e vette Firenze"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="rounded-2xl border border-[#B89758]/25 bg-white p-6 flex items-start gap-4">
                <Flame className="mt-1 h-6 w-6 shrink-0 text-[#6E1E2A]" />
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#1F1D1D]">
                    Un patrimonio irripetibile
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C5555]">
                    Con la chiusura della produzione nel 2022, ogni perla custodita
                    nell&apos;Atelier rappresenta un frammento autentico e non replicabile di
                    storia vetraria veneziana.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/collezione"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#6E1E2A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F5] transition-colors hover:bg-[#4A121B]"
            >
              Esplora la Collezione
              <ArrowRight className="h-4 w-4 text-[#D4BA82]" />
            </Link>
            <Link
              to="/contatti"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#6E1E2A]/35 bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E1E2A] transition-colors hover:border-[#6E1E2A]"
            >
              Visita l&apos;Atelier o il Museo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
