import React, { useMemo, useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { useProducts } from '../context/ProductsContext';
import { PRODUCT_CATEGORIES, type ProductCategory } from '../types';
import { ProductModal } from '../components/ProductModal';

type FilterValue = 'Tutte' | ProductCategory;

export const CollezionePage: React.FC = () => {
  const { products, loading } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('Tutte');
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Tutte') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const filterOptions: FilterValue[] = ['Tutte', ...PRODUCT_CATEGORIES];

  return (
    <div className="min-h-[75vh] bg-[#FAF8F5]">
      {/* Header */}
      <section className="border-b border-[#B89758]/20 bg-[#F3EFE8] py-16 lg:py-22">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B89758]">
            Catalogo Fotografico
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-[#1F1D1D] sm:text-6xl">
            Collezione &amp; Galleria
          </h1>
          <div className="gold-rule mx-auto my-7 max-w-xs" />
          <p className="text-base leading-relaxed text-[#5C5555] sm:text-lg">
            Perle millefiori, <em>king beads</em>, perle esagonali, cabochon e canne
            d&apos;epoca. Seleziona una creazione per aprire il carosello a schermo intero
            con zoom e dettagli storici.
          </p>
        </div>
      </section>

      {/* Filtri + Griglia */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:py-16">
        {/* Filtri Categoria */}
        <div
          role="tablist"
          aria-label="Filtra per categoria"
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          {filterOptions.map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === 'Tutte'
                ? products.length
                : products.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setModalIndex(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-200 ${
                  active
                    ? 'bg-[#6E1E2A] text-[#FAF8F5] shadow-md'
                    : 'border border-[#B89758]/35 bg-white text-[#5C5555] hover:border-[#6E1E2A] hover:text-[#6E1E2A]'
                }`}
              >
                {cat}
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.65rem] ${
                    active ? 'bg-white/20 text-white' : 'bg-[#F3EFE8] text-[#5C5555]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Stato caricamento / vuoto / griglia */}
        {loading ? (
          <div className="mt-16 text-center text-sm text-[#5C5555]">
            Caricamento collezione in corso…
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-[#B89758]/25 bg-white p-12 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-[#B89758]" />
            <h2 className="mt-4 font-serif text-2xl text-[#1F1D1D]">
              Nessuna creazione in questa categoria
            </h2>
            <p className="mt-2 text-sm text-[#5C5555]">
              Seleziona un&apos;altra categoria oppure aggiungi nuove foto dall&apos;Area
              Admin.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-[#B89758]/25 bg-white shadow-[0_6px_24px_rgba(31,29,29,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(110,30,42,0.1)]"
              >
                <button
                  type="button"
                  onClick={() => setModalIndex(idx)}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1E2A]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1F1D1D]">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#6E1E2A] opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5" />
                      Ingrandisci
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#B89758]">
                      {product.category}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl font-medium text-[#1F1D1D] transition-colors group-hover:text-[#6E1E2A]">
                      {product.title}
                    </h2>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5C5555]">
                      {product.description}
                    </p>
                    <p className="mt-4 border-t border-[#B89758]/15 pt-3 text-xs font-medium text-[#6E1E2A]/85">
                      {product.glassEra}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* MODAL SCORREVOLE */}
      <ProductModal
        products={filteredProducts}
        currentIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onChangeIndex={setModalIndex}
      />
    </div>
  );
};
