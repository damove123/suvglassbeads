import React, { useEffect, useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  X,
  Mail,
} from 'lucide-react';

const RECIPIENT_EMAIL = 'suv.venetianbeads@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

const TOPICS = [
  'Informazioni Atelier (Salizada dei Greci)',
  'Prenotazione Visita o Corso al Museo (Cannaregio)',
  'Richiesta su una Creazione specifica',
  'Informazioni Generali',
] as const;

interface ContactFormProps {
  preselectedProduct?: string;
  preselectedCategory?: string;
  onClearProduct?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  preselectedProduct = '',
  preselectedCategory = '',
  onClearProduct,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<string>(
    preselectedProduct ? TOPICS[2] : TOPICS[0]
  );
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (preselectedProduct) {
      setTopic(TOPICS[2]);
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `Buongiorno, vorrei ricevere maggiori informazioni sulla creazione "${preselectedProduct}".`
      );
    }
  }, [preselectedProduct]);

  const buildMailtoHref = () => {
    const subject = preselectedProduct
      ? `[SUV Venetian Beads] Richiesta: ${preselectedProduct}`
      : `[SUV Venetian Beads] ${topic}`;
    const bodyLines = [
      `Nome: ${name}`,
      `Email: ${email}`,
      phone ? `Telefono: ${phone}` : '',
      preselectedProduct ? `Prodotto: ${preselectedProduct}` : '',
      '',
      message,
    ].filter(Boolean);
    return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Protezione antispam invisibile

    setStatus('submitting');
    setErrorMessage('');

    const subject = preselectedProduct
      ? `Richiesta prodotto: ${preselectedProduct} — SUV Venetian Beads`
      : `${topic} — SUV Venetian Beads`;

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          Nome: name.trim(),
          Email: email.trim(),
          Telefono: phone.trim() || 'Non indicato',
          Argomento: topic,
          ...(preselectedProduct ? { Creazione: preselectedProduct } : {}),
          ...(preselectedCategory ? { Categoria: preselectedCategory } : {}),
          Messaggio: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Risposta non valida dal servizio email.');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMessage(
        'Non è stato possibile inviare il messaggio automaticamente. Puoi inviarlo direttamente con la tua app email usando il pulsante qui sotto.'
      );
    }
  };

  return (
    <div
      id="scrivici"
      className="scroll-mt-24 rounded-2xl border border-[#B89758]/35 bg-white p-6 shadow-[0_10px_36px_rgba(31,29,29,0.06)] sm:p-9 lg:p-11"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B89758]">
          Scrivici un Messaggio
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#1F1D1D] sm:text-4xl">
          {preselectedProduct
            ? 'Richiedi informazioni su questa creazione'
            : 'Contattaci via Email'}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#5C5555]">
          Compila il modulo per chiedere disponibilità di una perla, prenotare una visita o
          un corso al Museo di Cannaregio, oppure ricevere informazioni sull&apos;Atelier.
          Il messaggio arriva direttamente a{' '}
          <strong className="text-[#1F1D1D]">{RECIPIENT_EMAIL}</strong>.
        </p>
      </div>

      {/* Badge creazione preselezionata */}
      {preselectedProduct && (
        <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-[#6E1E2A]/25 bg-[#6E1E2A]/6 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Sparkles className="h-4 w-4 shrink-0 text-[#6E1E2A]" />
            <div className="min-w-0 text-sm">
              <span className="text-xs uppercase tracking-[0.12em] text-[#5C5555]">
                Creazione selezionata:{' '}
              </span>
              <strong className="font-medium text-[#6E1E2A]">{preselectedProduct}</strong>
            </div>
          </div>
          {onClearProduct && (
            <button
              type="button"
              onClick={onClearProduct}
              aria-label="Rimuovi selezione prodotto"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#6E1E2A] hover:bg-[#6E1E2A]/10"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {status === 'success' ? (
        <div
          role="status"
          className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50/75 p-6 text-center sm:p-8"
        >
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
          <h3 className="mt-3 font-serif text-2xl font-medium text-[#1F1D1D]">
            Messaggio inviato con successo
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5C5555]">
            Grazie per averci scritto. La tua richiesta è stata recapitata a{' '}
            <strong className="text-[#1F1D1D]">{RECIPIENT_EMAIL}</strong> e ti risponderemo
            al più presto.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#6E1E2A]/35 bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6E1E2A] hover:bg-[#6E1E2A] hover:text-white transition-colors"
          >
            Invia un altro messaggio
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          {/* Campo antispam nascosto */}
          <input
            type="text"
            name="_honey"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555]"
              >
                Nome e Cognome *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Il tuo nome"
                className="min-h-[46px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-4 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555]"
              >
                La tua Email *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@esempio.it"
                className="min-h-[46px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-4 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-phone"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555]"
              >
                Telefono / WhatsApp (opzionale)
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+39 ..."
                className="min-h-[46px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-4 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555]"
              >
                Argomento
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="min-h-[46px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-4 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
              >
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555]"
            >
              Messaggio *
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Scrivi qui la tua richiesta, le date preferite per una visita al Museo o i dettagli sulle perle che ti interessano..."
              className="w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-4 py-3 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none resize-y"
            />
          </div>

          {status === 'error' && (
            <div
              role="alert"
              className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950"
            >
              <p className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                {errorMessage}
              </p>
              <a
                href={buildMailtoHref()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#6E1E2A] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#4A121B]"
              >
                <Mail className="h-3.5 w-3.5 text-[#D4BA82]" />
                Apri nella tua app Email
              </a>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#6E1E2A] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F5] shadow-sm transition-all hover:bg-[#4A121B] hover:shadow-md disabled:opacity-60"
            >
              <Send className="h-4 w-4 text-[#D4BA82]" />
              {status === 'submitting' ? 'Invio in corso…' : 'Invia Messaggio'}
            </button>

            <a
              href={buildMailtoHref()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 text-xs font-medium text-[#5C5555] underline underline-offset-4 hover:text-[#6E1E2A]"
            >
              <Mail className="h-3.5 w-3.5" />
              Oppure scrivi dal tuo client email
            </a>
          </div>
        </form>
      )}
    </div>
  );
};
