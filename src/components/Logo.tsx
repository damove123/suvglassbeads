import React from 'react';

interface LogoProps {
  /** 'dark' per sfondi chiari (avorio/bianco); 'light' per sfondi scuri (footer/hero) */
  variant?: 'dark' | 'light';
  /** Versione compatta per navbar e spazi ridotti */
  compact?: boolean;
  /** Mostra la firma "di Sito Nicolò" accanto a Suv */
  showSignature?: boolean;
  className?: string;
}

/**
 * Logo ufficiale SUV di Sito Nicolò — VENETIAN BEADS.
 * Riprende fedelmente il biglietto da visita del brand:
 * - Scritta calligrafica "Suv" in bordeaux veneziano (#5E1424)
 * - Firma "di Sito Nicolò" affiancata
 * - Sottotitolo pulito "VENETIAN BEADS"
 * - Iconico Corno Ducale veneziano inclinato in alto a destra con fascia dorata e perline
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  compact = false,
  showSignature = true,
  className = '',
}) => {
  const primaryColor = variant === 'dark' ? '#5E1424' : '#FAF8F5';
  const subtitleColor = variant === 'dark' ? '#6E1E2A' : '#E2D7C5';
  const capFill = variant === 'dark' ? '#6E1E2A' : '#8C2B39';
  const capShadow = variant === 'dark' ? '#420B17' : '#3A0A14';
  const goldTrim = '#C5A059';
  const goldBright = '#E8CF96';

  return (
    <div
      className={`relative inline-flex items-end select-none ${
        compact ? 'pt-2 pb-0.5' : 'pt-3 pb-1'
      } ${className}`}
    >
      {/* Blocco principale: "Suv" + "VENETIAN BEADS" */}
      <div className="relative flex flex-col leading-none">
        <div className="flex items-baseline">
          <span
            className={`font-normal tracking-tight leading-[0.82] ${
              compact ? 'text-[2.15rem] sm:text-[2.45rem]' : 'text-[2.85rem] sm:text-[3.2rem]'
            }`}
            style={{
              fontFamily: 'var(--font-script)',
              color: primaryColor,
            }}
          >
            Suv
          </span>

          {showSignature && (
            <span
              className={`ml-1.5 whitespace-nowrap leading-none ${
                compact ? 'text-[0.82rem] sm:text-[0.95rem]' : 'text-[1.05rem] sm:text-[1.2rem]'
              }`}
              style={{
                fontFamily: 'var(--font-script)',
                color: primaryColor,
              }}
            >
              di Sito Nicolò
            </span>
          )}
        </div>

        <span
          className={`font-sans uppercase font-normal tracking-[0.22em] ${
            compact
              ? 'mt-1 pl-[1.45rem] text-[0.5rem] sm:pl-[1.65rem] sm:text-[0.56rem]'
              : 'mt-1.5 pl-[2rem] text-[0.62rem] sm:pl-[2.2rem] sm:text-[0.68rem]'
          }`}
          style={{ color: subtitleColor }}
        >
          Venetian Beads
        </span>

        {/* Corno Ducale veneziano (cappello del Doge) inclinato sopra "v / di" */}
        <svg
          viewBox="0 0 64 46"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={`pointer-events-none absolute rotate-[14deg] drop-shadow-[0_2px_3px_rgba(31,29,29,0.22)] ${
            compact
              ? showSignature
                ? '-top-2.5 right-[3.4rem] sm:right-[4.1rem] h-6 w-8 sm:h-7 sm:w-9'
                : '-top-2.5 -right-5 h-6 w-8'
              : showSignature
                ? '-top-3.5 right-[4.4rem] sm:right-[5.1rem] h-8 w-11 sm:h-9 sm:w-12'
                : '-top-3 -right-6 h-8 w-11'
          }`}
        >
          {/* Interno scuro dell'apertura del Corno */}
          <ellipse cx="31" cy="36" rx="22" ry="5.5" fill={capShadow} />

          {/* Corpo del Corno Ducale in broccato bordeaux */}
          <path
            d="M11 33C11 23 17 16 26 14C34 12 40 7.5 44.5 4.5C47.5 2.6 51 4.2 51.5 8.5C52.5 16 53 24 51.5 32.5C43 35.5 21 35.5 11 33Z"
            fill={capFill}
            stroke={goldTrim}
            strokeWidth="1.2"
          />

          {/* Motivo broccato oro sul corpo */}
          <path
            d="M21 26C25 21 32 19 37 16M29 27C34 22 41 18 46 13M18 22C21 19 25 18 28 17"
            stroke={goldBright}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M44.5 7.5C46 11 46 17 44.5 24"
            stroke={goldTrim}
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Fascia circlet dorata alla base */}
          <path
            d="M9.5 31.5C20 35.2 42 35.2 52.8 31.5L51.8 37.2C41.5 40.8 20.5 40.8 10.5 37.2L9.5 31.5Z"
            fill={goldTrim}
            stroke={capShadow}
            strokeWidth="0.9"
          />

          {/* Filetto luminoso superiore della fascia */}
          <path
            d="M11 32.8C21 36.2 41 36.2 51.5 32.8"
            stroke={goldBright}
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Perline e gemme incastonate lungo la fascia del Corno */}
          <circle cx="15.5" cy="35.6" r="1.4" fill={goldBright} />
          <circle cx="22.5" cy="37" r="1.6" fill="#FAF8F5" />
          <circle cx="31" cy="37.6" r="1.8" fill={goldBright} />
          <circle cx="39.5" cy="37" r="1.6" fill="#FAF8F5" />
          <circle cx="46.5" cy="35.6" r="1.4" fill={goldBright} />
        </svg>
      </div>
    </div>
  );
};
