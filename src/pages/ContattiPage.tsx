import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  Calendar,
  User,
} from 'lucide-react';
import { ContactForm } from '../components/ContactForm';

export const ContattiPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('prodotto') || '';
  const preselectedCategory = searchParams.get('categoria') || '';

  useEffect(() => {
    if (preselectedProduct) {
      const formEl = document.getElementById('scrivici');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [preselectedProduct]);

  const handleClearProduct = () => {
    setSearchParams({}, { replace: true });
  };
  return (
    <div className="bg-[#FAF8F5]">
      {/* Header */}
      <section className="border-b border-[#B89758]/20 bg-[#F3EFE8] py-16 lg:py-22">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B89758]">
            Venezia · Due Sedi Distinte
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-[#1F1D1D] sm:text-6xl">
            Contatti &amp; Sedi
          </h1>
          <div className="gold-rule mx-auto my-7 max-w-xs" />
          <p className="text-base leading-relaxed text-[#5C5555] sm:text-lg">
            Ti accogliamo a Venezia in due luoghi distinti: l&apos;
            <strong className="text-[#1F1D1D]">Atelier di Castello</strong> per la vendita al
            pubblico e l&apos;
            <strong className="text-[#1F1D1D]">Ex Laboratorio e Museo di Cannaregio</strong>{' '}
            per visite guidate e corsi su appuntamento.
          </p>
        </div>
      </section>

      {/* Le due sedi */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* SEDE 1: ATELIER SALIZADA DEI GRECI */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-[#B89758]/30 bg-white shadow-[0_10px_34px_rgba(31,29,29,0.06)]">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src="/images/atelier-salizada.jpg"
                alt="Atelier SUV Venetian Beads in Salizada dei Greci, Castello, Venezia"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-[#6E1E2A] px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#FAF8F5] shadow">
                1 · Punto Vendita
              </span>
            </div>

            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <div className="flex flex-1 flex-col space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89758]">
                    Sestiere di Castello
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-medium text-[#1F1D1D] sm:text-[2.15rem]">
                    L&apos;Atelier in Salizada dei Greci
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#5C5555] lg:min-h-[5.75rem]">
                  Vendita al pubblico, appassionati e collezionisti di tutto il materiale e
                  delle perle già prodotte nel laboratorio storico di famiglia.
                </p>

                <div className="flex flex-1 flex-col justify-center space-y-3 rounded-xl border border-[#B89758]/20 bg-[#FAF8F5] p-5 text-sm lg:min-h-[156px]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1E2A]" />
                    <div>
                      <p className="font-semibold text-[#1F1D1D]">
                        Salizada dei Greci, 3467
                      </p>
                      <p className="text-[#5C5555]">
                        30122 Venezia (Sestiere di Castello)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 shrink-0 text-[#6E1E2A]" />
                    <p className="text-[#1F1D1D]">
                      Gestito da: <strong>Nicolò Sito</strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#6E1E2A]" />
                    <p className="text-[#1F1D1D]">
                      Aperto tutti i giorni dalle <strong>10:30 alle 19:00</strong>
                    </p>
                  </div>
                </div>

                {/* Pulsanti rapidi */}
                <div className="grid gap-3 sm:grid-cols-3 pt-1">
                  <a
                    href="tel:+393278943065"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6E1E2A] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#4A121B]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4BA82]" />
                    Chiama
                  </a>
                  <a
                    href="https://wa.me/393278943065?text=Buongiorno%2C%20vorrei%20informazioni%20sull%27Atelier%20SUV%20Venetian%20Beads."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#6E1E2A]/30 bg-[#FAF8F5] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#6E1E2A] transition-colors hover:bg-[#6E1E2A]/8"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href="mailto:suv.venetianbeads@gmail.com?subject=Informazioni%20Atelier%20Salizada%20dei%20Greci"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B89758]/45 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#1F1D1D] transition-colors hover:border-[#6E1E2A] hover:text-[#6E1E2A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#B89758]" />
                    Email
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5555]">
                  <span>Tel. +39 327 8943065</span>
                  <span>suv.venetianbeads@gmail.com</span>
                </div>
              </div>

              {/* Mappa Google Maps con puntino esatto su Salizada dei Greci 3467 */}
              <div className="mt-7 overflow-hidden rounded-xl border border-[#B89758]/25">
                <iframe
                  title="Mappa Atelier Salizada dei Greci 3467, Venezia"
                  src="https://maps.google.com/maps?q=Salizada+dei+Greci+3467,+30122+Venezia+VE,+Italy&hl=it&z=17&output=embed"
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Salizada+dei+Greci+3467,+30122+Venezia+VE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6E1E2A] hover:bg-[#F3EFE8]"
                >
                  Apri indicazioni su Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>

          {/* SEDE 2: EX LABORATORIO E MUSEO */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-[#B89758]/30 bg-white shadow-[0_10px_34px_rgba(31,29,29,0.06)]">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src="/images/museo-laboratorio.jpg"
                alt="Ex Laboratorio e Museo privato SUV Venetian Beads a Cannaregio, Venezia"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-[#1F1D1D]/90 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#D4BA82] shadow">
                2 · Visite &amp; Corsi
              </span>
            </div>

            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <div className="flex flex-1 flex-col space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89758]">
                    Sestiere di Cannaregio · Vicino Stazione Santa Lucia
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-medium text-[#1F1D1D] sm:text-[2.15rem]">
                    L&apos;Ex Laboratorio e Museo
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#5C5555] lg:min-h-[5.75rem]">
                  Lo spazio storico in cui Salvatore e Antonella hanno lavorato il vetro fino
                  al 2022, oggi trasformato in museo privato. Accoglie visite guidate alla
                  scoperta degli strumenti e dei materiali d&apos;epoca, oltre a corsi per
                  imparare l&apos;antico mestiere della lavorazione a lume.
                </p>

                <div className="flex flex-1 flex-col justify-center space-y-3 rounded-xl border border-[#B89758]/20 bg-[#FAF8F5] p-5 text-sm lg:min-h-[156px]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1E2A]" />
                    <div>
                      <p className="font-semibold text-[#1F1D1D]">
                        Calle Priuli dei Cavaletti, 97/D
                      </p>
                      <p className="text-[#5C5555]">
                        30121 Venezia (Cannaregio, vicino stazione ferroviaria Santa Lucia)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1E2A]" />
                    <p className="text-[#1F1D1D]">
                      Apertura:{' '}
                      <strong>
                        esclusivamente su visite programmate, previo appuntamento
                      </strong>
                    </p>
                  </div>
                </div>

                {/* Pulsanti rapidi */}
                <div className="grid gap-3 sm:grid-cols-3 pt-1">
                  <a
                    href="tel:+393291091926"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6E1E2A] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#4A121B]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4BA82]" />
                    Chiama
                  </a>
                  <a
                    href="https://wa.me/393291091926?text=Buongiorno%2C%20vorrei%20prenotare%20una%20visita%20o%20un%20corso%20al%20Museo%20SUV%20Venetian%20Beads."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#6E1E2A]/30 bg-[#FAF8F5] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#6E1E2A] transition-colors hover:bg-[#6E1E2A]/8"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href="mailto:suv.venetianbeads@gmail.com?subject=Prenotazione%20Visita%20o%20Corso%20Museo%20Cannaregio"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B89758]/45 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#1F1D1D] transition-colors hover:border-[#6E1E2A] hover:text-[#6E1E2A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#B89758]" />
                    Email
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5555]">
                  <span>Tel. +39 329 1091926</span>
                  <span>suv.venetianbeads@gmail.com</span>
                </div>
              </div>

              {/* Mappa Google Maps con puntino esatto su Calle Priuli dei Cavaletti 97/D */}
              <div className="mt-7 overflow-hidden rounded-xl border border-[#B89758]/25">
                <iframe
                  title="Mappa Ex Laboratorio e Museo Calle Priuli dei Cavaletti 97/D, Venezia"
                  src="https://maps.google.com/maps?q=Calle+Priuli+dei+Cavaletti+97D,+30121+Venezia+VE,+Italy&hl=it&z=17&output=embed"
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Calle+Priuli+dei+Cavaletti+97D,+30121+Venezia+VE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6E1E2A] hover:bg-[#F3EFE8]"
                >
                  Apri indicazioni su Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Modulo Email diretto (gratuito via FormSubmit) */}
        <div className="mt-14 lg:mt-20">
          <ContactForm
            preselectedProduct={preselectedProduct}
            preselectedCategory={preselectedCategory}
            onClearProduct={handleClearProduct}
          />
        </div>
      </section>
    </div>
  );
};
