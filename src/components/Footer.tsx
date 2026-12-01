import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Lock } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F1D1D] text-[#E6DFD5] border-t border-[#B89758]/30">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-5">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-[#C7BEB2]">
              <strong className="font-medium text-[#FAF8F5]">
                Scognamiglio Umberto Venezia
              </strong>
              . Dal 1940 custodi dell&apos;arte veneziana delle perle di vetro a lume,
              Patrimonio Immateriale dell&apos;Umanità UNESCO.
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-[#B89758]">
              Venezia · Italia
            </p>
          </div>

          {/* Navigazione */}
          <div>
            <h2 className="font-serif text-lg font-medium tracking-wide text-[#FAF8F5] mb-5">
              Esplora
            </h2>
            <ul className="space-y-3 text-sm text-[#C7BEB2]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#D4BA82]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/storia" className="transition-colors hover:text-[#D4BA82]">
                  Chi Siamo &amp; Storia dal 1940
                </Link>
              </li>
              <li>
                <Link to="/collezione" className="transition-colors hover:text-[#D4BA82]">
                  Collezione &amp; Galleria
                </Link>
              </li>
              <li>
                <Link to="/contatti" className="transition-colors hover:text-[#D4BA82]">
                  Contatti, Atelier &amp; Museo
                </Link>
              </li>
            </ul>
          </div>

          {/* Atelier Salizada dei Greci */}
          <div>
            <h2 className="font-serif text-lg font-medium tracking-wide text-[#FAF8F5] mb-5">
              Atelier · Punto Vendita
            </h2>
            <ul className="space-y-3 text-sm text-[#C7BEB2]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#B89758] mt-0.5" />
                <span>
                  Salizada dei Greci, 3467
                  <br />
                  30122 Venezia (Castello)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#B89758] mt-0.5" />
                <span>Tutti i giorni · 10:30 – 19:00</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B89758]" />
                <a href="tel:+393278943065" className="hover:text-[#D4BA82] transition-colors">
                  +39 327 8943065
                </a>
              </li>
            </ul>
          </div>

          {/* Ex Laboratorio e Museo */}
          <div>
            <h2 className="font-serif text-lg font-medium tracking-wide text-[#FAF8F5] mb-5">
              Ex Laboratorio &amp; Museo
            </h2>
            <ul className="space-y-3 text-sm text-[#C7BEB2]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#B89758] mt-0.5" />
                <span>
                  Calle Priuli dei Cavaletti, 97/D
                  <br />
                  30121 Venezia (Cannaregio)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#B89758] mt-0.5" />
                <span>Su appuntamento (visite &amp; corsi)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B89758]" />
                <a href="tel:+393291091926" className="hover:text-[#D4BA82] transition-colors">
                  +39 329 1091926
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B89758]" />
                <a
                  href="mailto:suv.venetianbeads@gmail.com"
                  className="hover:text-[#D4BA82] transition-colors break-all"
                >
                  suv.venetianbeads@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-rule my-10 opacity-40" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[#9C9287] sm:flex-row">
          <p>
            © {new Date().getFullYear()} SUV Venetian Beads — Scognamiglio Umberto Venezia.
            Tutti i diritti riservati.
          </p>
          <Link
            to="/admin"
            className="inline-flex min-h-[40px] items-center gap-1.5 px-2 text-[#9C9287]/80 transition-colors hover:text-[#D4BA82]"
          >
            <Lock className="h-3.5 w-3.5" />
            Area Riservata
          </Link>
        </div>
      </div>
    </footer>
  );
};
