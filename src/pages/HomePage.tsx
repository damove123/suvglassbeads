import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Clock,
  MapPin,
  Sparkles,
  Eye,
  Flame,
  Calendar,
} from 'lucide-react';
import { useProducts } from '../context/ProductsContext';
import { ProductModal } from '../components/ProductModal';

export const HomePage: React.FC = () => {
  const { products } = useProducts();
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const previewProducts = products.slice(0, 6);

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative min-h-[76svh] sm:min-h-[82vh] flex items-center bg-[#1A1113] text-[#FAF8F5]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-venetian-beads.jpg"
            alt="Perle di vetro veneziane lavorate a lume da SUV Venetian Beads"
            className="h-full w-full object-cover object-center opacity-55"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#190C0F]/92 via-[#231015]/78 to-[#190C0F]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#190C0F]/80 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:py-32">
          <div className="max-w-2xl space-y-6 sm:space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89758]/50 bg-[#190C0F]/60 px-3.5 py-1.5 backdrop-blur-sm">
              <Award className="h-4 w-4 shrink-0 text-[#D4BA82]" />
              <span className="text-[0.68rem] sm:text-[0.72rem] font-medium uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#E6D6B8]">
                Patrimonio Immateriale dell&apos;Umanità UNESCO
              </span>
            </div>

            <h1 className="font-serif text-[2.55rem] font-medium leading-[1.06] tracking-tight text-[#FAF8F5] sm:text-6xl lg:text-[4.4rem]">
              L&apos;Arte delle Perle di Vetro a Venezia
            </h1>

            <p className="text-[0.96rem] leading-relaxed text-[#E2D9CE] sm:text-lg font-light">
              Dal 1940 <strong className="font-medium text-white">SUV Venetian Beads</strong>{' '}
              custodisce l&apos;antico sapere dei maestri perlèri veneziani: creazioni uniche
              lavorate a lume con canne e murrine di Murano originali degli anni &apos;30 e
              &apos;40.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                to="/collezione"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#6E1E2A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F5] shadow-lg transition-all duration-200 hover:bg-[#4A121B] hover:shadow-xl"
              >
                Scopri la Collezione
                <ArrowRight className="h-4 w-4 text-[#D4BA82]" />
              </Link>
              <Link
                to="/contatti"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#D4BA82]/60 bg-white/8 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F5] backdrop-blur-sm transition-all duration-200 hover:bg-white/16 hover:border-[#D4BA82]"
              >
                Visita l&apos;Atelier
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUZIONE AL BRAND */}
      <section className="relative bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B89758]">
            Scognamiglio Umberto Venezia · Dal 1940
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#1F1D1D] sm:text-5xl">
            Quattro generazioni di fuoco, vetro d&apos;epoca e maestria lagunare
          </h2>
          <div className="gold-rule mx-auto my-8 max-w-xs" />
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#5C5555] sm:text-lg">
            Nel cuore più autentico di Venezia,{' '}
            <strong className="font-semibold text-[#1F1D1D]">SUV Venetian Beads</strong>{' '}
            (acronimo di <em>Scognamiglio Umberto Venezia</em>) custodisce e valorizza la
            lavorazione delle perle di vetro a lume. Una storia di famiglia che attraversa
            oltre ottant&apos;anni di artigianato veneziano e oggi vive tra l&apos;Atelier di
            Salizada dei Greci e lo storico Ex Laboratorio trasformato in museo privato a
            Cannaregio.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3 text-left">
            <div className="rounded-2xl border border-[#B89758]/25 bg-white p-6 shadow-[0_4px_20px_rgba(31,29,29,0.03)]">
              <Flame className="h-6 w-6 text-[#6E1E2A]" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#1F1D1D]">
                Lavorazione a Lume
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5555]">
                Ogni perla nasce alla fiamma, modellata a mano attorno a un filo metallico
                secondo l&apos;antica tradizione dei <em className="pr-0.5">perlèri</em>{' '}
                veneziani.
              </p>
            </div>
            <div className="rounded-2xl border border-[#B89758]/25 bg-white p-6 shadow-[0_4px_20px_rgba(31,29,29,0.03)]">
              <Sparkles className="h-6 w-6 text-[#6E1E2A]" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#1F1D1D]">
                Vetro Anni &apos;30 e &apos;40
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5555]">
                Canne di Murano originali d&apos;epoca, murrine millefiori e rarissime{' '}
                <em>vette Firenze</em> custodite nell&apos;archivio di famiglia.
              </p>
            </div>
            <div className="rounded-2xl border border-[#B89758]/25 bg-white p-6 shadow-[0_4px_20px_rgba(31,29,29,0.03)]">
              <Award className="h-6 w-6 text-[#6E1E2A]" />
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#1F1D1D]">
                Eredità UNESCO
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5555]">
                L&apos;Arte delle Perle di Vetro è riconosciuta Patrimonio Culturale
                Immateriale dell&apos;Umanità UNESCO dal 2020.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PREVIEW GALLERIA / PRODOTTI */}
      <section className="bg-[#F3EFE8] py-20 lg:py-28 border-y border-[#B89758]/20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B89758]">
                Selezione d&apos;Archivio
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#1F1D1D] sm:text-5xl">
                Le Creazioni della Collezione
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C5555] sm:text-base">
                Esplora una selezione delle nostre perle storiche. Clicca su qualsiasi
                creazione per aprire la vista ingrandita e scorrere l&apos;intero archivio.
              </p>
            </div>

            <Link
              to="/collezione"
              className="inline-flex items-center gap-2 rounded-full border border-[#6E1E2A] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6E1E2A] transition-colors hover:bg-[#6E1E2A] hover:text-white"
            >
              Vedi tutta la collezione ({products.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {previewProducts.map((product, index) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-[#B89758]/25 bg-white shadow-[0_6px_24px_rgba(31,29,29,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(110,30,42,0.1)]"
              >
                <button
                  type="button"
                  onClick={() => setModalIndex(index)}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1E2A]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1F1D1D]">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#6E1E2A] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5" />
                      Esplora
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#B89758]">
                      {product.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#1F1D1D] transition-colors group-hover:text-[#6E1E2A]">
                      {product.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#5C5555]">
                      {product.description}
                    </p>
                    <p className="mt-4 text-xs font-medium text-[#6E1E2A]/85">
                      {product.glassEra}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LE DUE REALTÀ A VENEZIA */}
      <section className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B89758]">
              Venezia · Castello &amp; Cannaregio
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#1F1D1D] sm:text-5xl">
              Le Due Realtà a Venezia
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5555] sm:text-base">
              Due luoghi complementari nel cuore della città lagunare: l&apos;Atelier per
              acquistare le creazioni storiche e l&apos;Ex Laboratorio per vivere la memoria
              del mestiere.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {/* Card 1: Atelier */}
            <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#B89758]/30 bg-white shadow-[0_8px_30px_rgba(31,29,29,0.05)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/atelier-salizada.jpg"
                  alt="L'Atelier SUV Venetian Beads in Salizada dei Greci, Venezia"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#6E1E2A] px-3.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#FAF8F5]">
                  Punto Vendita
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="font-serif text-3xl font-medium text-[#1F1D1D]">
                    L&apos;Atelier in Salizada dei Greci
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5555]">
                    Gestito da <strong className="text-[#1F1D1D]">Nicolò Sito</strong>, è
                    dedicato alla vendita al pubblico, ad appassionati e collezionisti di
                    tutte le perle e del materiale vitreo prodotto nello storico laboratorio
                    di famiglia.
                  </p>
                  <div className="mt-5 space-y-2.5 text-sm text-[#1F1D1D]">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1E2A]" />
                      Salizada dei Greci, 3467 — 30122 Venezia (Castello)
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-[#6E1E2A]" />
                      Aperto tutti i giorni · 10:30 – 19:00
                    </p>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#B89758]/20">
                  <Link
                    to="/contatti"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E1E2A] hover:text-[#4A121B]"
                  >
                    Contatti e indicazioni
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 2: Museo */}
            <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#B89758]/30 bg-white shadow-[0_8px_30px_rgba(31,29,29,0.05)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/museo-laboratorio.jpg"
                  alt="L'Ex Laboratorio e Museo privato SUV a Cannaregio, Venezia"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#1F1D1D]/90 px-3.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#D4BA82]">
                  Visite &amp; Corsi
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="font-serif text-3xl font-medium text-[#1F1D1D]">
                    L&apos;Ex Laboratorio e Museo
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5555]">
                    Lo spazio storico in cui{' '}
                    <strong className="text-[#1F1D1D]">Salvatore e Antonella</strong> hanno
                    lavorato il vetro fino al 2022, oggi museo privato per visite guidate e
                    corsi dedicati all&apos;antico mestiere della lavorazione a lume.
                  </p>
                  <div className="mt-5 space-y-2.5 text-sm text-[#1F1D1D]">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1E2A]" />
                      Calle Priuli dei Cavaletti, 97/D — 30121 Venezia (Cannaregio)
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 shrink-0 text-[#6E1E2A]" />
                      Esclusivamente su visite programmate, previo appuntamento
                    </p>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#B89758]/20">
                  <Link
                    to="/contatti"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E1E2A] hover:text-[#4A121B]"
                  >
                    Prenota una visita o un corso
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA EDITORIALE STORIA */}
      <section className="bg-[#6E1E2A] text-[#FAF8F5] py-16 lg:py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 px-6 text-center sm:px-8 lg:flex-row lg:text-left">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4BA82]">
              Dal 1940 a Oggi
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">
              Scopri la storia della famiglia e il valore del vetro d&apos;epoca
            </h2>
          </div>
          <Link
            to="/storia"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#FAF8F5] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E1E2A] transition-colors hover:bg-[#F3EFE8]"
          >
            Leggi la nostra storia
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* MODAL LIGHTBOX INTERATTIVO */}
      <ProductModal
        products={products}
        currentIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onChangeIndex={setModalIndex}
      />
    </div>
  );
};
