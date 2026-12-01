import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Clock,
  Flame,
  Mail,
} from 'lucide-react';
import type { BeadProduct } from '../types';

interface ProductModalProps {
  products: BeadProduct[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

/**
 * Lightbox / Modal interattivo basato sull'elemento nativo <dialog> (showModal).
 * Ottimizzato per desktop, iPad e mobile: supporta swipe touch sinistra/destra,
 * frecce tastiera (← / → / Esc), zoom, miniature scorrevoli e light-dismiss.
 */
export const ProductModal: React.FC<ProductModalProps> = ({
  products,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const isOpen = currentIndex !== null && products[currentIndex] !== undefined;
  const activeProduct = isOpen ? products[currentIndex] : null;

  const goPrev = useCallback(() => {
    if (currentIndex === null || products.length <= 1) return;
    setZoomed(false);
    onChangeIndex((currentIndex - 1 + products.length) % products.length);
  }, [currentIndex, products.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (currentIndex === null || products.length <= 1) return;
    setZoomed(false);
    onChangeIndex((currentIndex + 1) % products.length);
  }, [currentIndex, products.length, onChangeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setZoomed(false);
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutsideContent = (e: PointerEvent) => {
      const box = contentRef.current?.getBoundingClientRect();
      if (!box) return false;
      return (
        e.clientX < box.left ||
        e.clientX > box.right ||
        e.clientY < box.top ||
        e.clientY > box.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!supportsClosedBy) {
        pressedOutside = isOutsideContent(e);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!supportsClosedBy && pressedOutside && isOutsideContent(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomed) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomed || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-full h-full items-center justify-center p-2 sm:p-5 lg:p-6"
    >
      {activeProduct && currentIndex !== null && (
        <div
          ref={contentRef}
          className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#B89758]/30 bg-[#FAF8F5] shadow-2xl"
        >
          {/* Barra superiore */}
          <div className="flex items-center justify-between gap-2 border-b border-[#B89758]/20 bg-white/90 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex max-w-[190px] sm:max-w-none items-center gap-1.5 truncate rounded-full bg-[#6E1E2A]/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#6E1E2A]">
                <Sparkles className="h-3 w-3 shrink-0 text-[#B89758]" />
                <span className="truncate">{activeProduct.category}</span>
              </span>
              <span className="shrink-0 text-xs font-medium text-[#5C5555]">
                {currentIndex + 1} / {products.length}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Riduci zoom immagine' : 'Ingrandisci immagine'}
                className="inline-flex h-10 min-w-[40px] items-center justify-center gap-1.5 rounded-full border border-[#B89758]/35 bg-[#FAF8F5] px-3 text-xs font-medium text-[#1F1D1D] transition-colors hover:border-[#6E1E2A] hover:text-[#6E1E2A]"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Adatta</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" />
                    <span className="hidden sm:inline">Zoom</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Chiudi galleria"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B89758]/35 bg-[#FAF8F5] text-[#1F1D1D] transition-colors hover:bg-[#6E1E2A] hover:text-white hover:border-[#6E1E2A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Corpo principale: immagine + dettagli */}
          <div className="grid flex-1 overflow-y-auto lg:grid-cols-[1.35fr_1fr]">
            {/* Area immagine con swipe touch + frecce */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex min-h-[260px] sm:min-h-[380px] items-center justify-center overflow-hidden bg-[#171314]"
            >
              <div
                className={`flex h-full w-full items-center justify-center overflow-auto p-3 sm:p-5 transition-transform duration-300 ${
                  zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setZoomed((z) => !z)}
              >
                <img
                  src={activeProduct.imageUrl}
                  alt={activeProduct.title}
                  className={`rounded-lg object-contain transition-transform duration-300 ${
                    zoomed
                      ? 'max-h-none w-[165%] max-w-none'
                      : 'max-h-[46dvh] sm:max-h-[54dvh] w-auto max-w-full'
                  }`}
                />
              </div>

              {products.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Creazione precedente"
                    className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-[#6E1E2A] active:scale-95"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Creazione successiva"
                    className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-[#6E1E2A] active:scale-95"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Pannello descrittivo */}
            <div className="flex flex-col justify-between bg-[#FAF8F5] p-5 sm:p-7 lg:p-8">
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#B89758]">
                    Archivio Storico · Venezia
                  </p>
                  <h1
                    id="product-modal-title"
                    className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-[#1F1D1D] sm:text-3xl lg:text-[2.1rem]"
                  >
                    {activeProduct.title}
                  </h1>
                </div>

                <div className="gold-rule" />

                <p className="text-sm leading-relaxed text-[#5C5555] sm:text-[0.95rem]">
                  {activeProduct.description}
                </p>

                <div className="space-y-3 rounded-xl border border-[#B89758]/25 bg-white p-4">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1E2A]" />
                    <div>
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#5C5555]">
                        Epoca del Vetro
                      </p>
                      <p className="text-sm font-medium text-[#1F1D1D]">
                        {activeProduct.glassEra}
                      </p>
                    </div>
                  </div>

                  {activeProduct.technique && (
                    <div className="flex items-start gap-3 border-t border-[#B89758]/15 pt-3">
                      <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1E2A]" />
                      <div>
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#5C5555]">
                          Tecnica Artigianale
                        </p>
                        <p className="text-sm font-medium text-[#1F1D1D]">
                          {activeProduct.technique}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const params = new URLSearchParams({
                      prodotto: activeProduct.title,
                      categoria: activeProduct.category,
                    });
                    dialogRef.current?.close();
                    navigate(`/contatti?${params.toString()}#scrivici`);
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#6E1E2A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] shadow-sm transition-colors hover:bg-[#4A121B]"
                >
                  <Mail className="h-4 w-4 text-[#D4BA82]" />
                  Richiedi informazioni su questa creazione
                </button>

                <div className="rounded-xl bg-[#6E1E2A]/6 p-4 text-xs leading-relaxed text-[#5C5555]">
                  Pezzi unici della produzione storica SUV disponibili presso l&apos;Atelier in{' '}
                  <strong className="text-[#1F1D1D]">Salizada dei Greci, 3467 — Venezia</strong>.
                </div>
              </div>
            </div>
          </div>

          {/* Striscia miniature inferiore */}
          {products.length > 1 && (
            <div className="border-t border-[#B89758]/20 bg-white px-3 py-2.5 sm:px-5 sm:py-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                {products.map((item, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeIndex(idx)}
                      aria-label={`Visualizza ${item.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative h-12 w-16 sm:h-14 sm:w-18 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                        isActive
                          ? 'border-[#6E1E2A] ring-2 ring-[#B89758]/40 opacity-100'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.imageUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
};
