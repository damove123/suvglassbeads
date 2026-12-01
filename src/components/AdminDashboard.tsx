import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  RotateCcw,
  X,
  Database,
  LayoutGrid,
} from 'lucide-react';
import { useProducts } from '../context/ProductsContext';
import { uploadProductImage, type AdminUser } from '../firebase/services';
import { PRODUCT_CATEGORIES, type BeadProduct, type ProductCategory } from '../types';

interface AdminDashboardProps {
  user: AdminUser;
  onLogout: () => void;
}

const EMPTY_FORM = {
  title: '',
  category: 'Millefiori & Mosaico' as ProductCategory,
  glassEra: "Vetro di Murano originale anni '30 – '40",
  technique: 'Lavorazione a lume',
  description: '',
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const {
    products,
    isFirebaseMode,
    addProduct,
    updateProduct,
    deleteProduct,
    moveProduct,
    resetDemoCatalog,
  } = useProducts();

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [mobileTab, setMobileTab] = useState<'form' | 'catalog'>('catalog');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  // Conferma eliminazione via <dialog> nativo
  const [productToDelete, setProductToDelete] = useState<BeadProduct | null>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = deleteDialogRef.current;
    if (!dialog) return;
    if (productToDelete && !dialog.open) {
      dialog.showModal();
    } else if (!productToDelete && dialog.open) {
      dialog.close();
    }
  }, [productToDelete]);

  const handleFilePicked = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFeedback({ type: 'error', message: 'Seleziona un file immagine valido (JPG, PNG, WebP).' });
      return;
    }
    setSelectedFile(file);
    setFeedback(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleFilePicked(e.dataTransfer.files?.[0]);
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setSelectedFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleEdit = (product: BeadProduct) => {
    setEditingId(product.id);
    setForm({
      title: product.title,
      category: product.category,
      glassEra: product.glassEra,
      technique: product.technique || '',
      description: product.description,
    });
    setPreviewUrl(product.imageUrl);
    setSelectedFile(null);
    setFeedback(null);
    setMobileTab('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!form.title.trim() || !form.description.trim()) {
      setFeedback({ type: 'error', message: 'Inserisci almeno Titolo e Descrizione.' });
      return;
    }
    if (!editingId && !selectedFile && !previewUrl) {
      setFeedback({ type: 'error', message: 'Carica una fotografia del prodotto.' });
      return;
    }

    setSubmitting(true);
    try {
      let imageUrl = previewUrl;
      if (selectedFile) {
        imageUrl = await uploadProductImage(selectedFile);
      }

      if (editingId) {
        await updateProduct(editingId, {
          title: form.title.trim(),
          category: form.category,
          glassEra: form.glassEra.trim() || "Vetro di Murano d'epoca",
          technique: form.technique.trim(),
          description: form.description.trim(),
          imageUrl,
        });
        setFeedback({ type: 'success', message: 'Creazione aggiornata con successo.' });
      } else {
        await addProduct({
          title: form.title.trim(),
          category: form.category,
          glassEra: form.glassEra.trim() || "Vetro di Murano d'epoca",
          technique: form.technique.trim(),
          description: form.description.trim(),
          imageUrl,
          featured: true,
        });
        setFeedback({
          type: 'success',
          message: 'Nuova creazione aggiunta! È già visibile in Home e Collezione.',
        });
      }
      resetForm();
      setMobileTab('catalog');
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Errore durante il salvataggio.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    try {
      await deleteProduct(productToDelete.id);
      if (editingId === productToDelete.id) {
        resetForm();
      }
      setFeedback({
        type: 'success',
        message: `"${productToDelete.title}" rimossa dal catalogo.`,
      });
    } catch {
      setFeedback({ type: 'error', message: 'Errore durante l’eliminazione.' });
    } finally {
      setProductToDelete(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
      {/* Header Dashboard */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#B89758]/25 pb-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B89758]">
            Area Gestione Catalogo
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-[#1F1D1D] sm:text-4xl">
            Dashboard SUV Venetian Beads
          </h1>
          <p className="mt-1 text-xs text-[#5C5555] break-all">
            Connesso come <strong className="text-[#1F1D1D]">{user.email}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium ${
              isFirebaseMode
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-amber-50 text-amber-900 border border-amber-200'
            }`}
          >
            <Database className="h-3.5 w-3.5 shrink-0" />
            {isFirebaseMode ? 'Firebase Attivo' : 'Modalità Demo'}
          </span>

          {!isFirebaseMode && (
            <button
              type="button"
              onClick={() => {
                resetDemoCatalog();
                setFeedback({ type: 'success', message: 'Catalogo demo iniziale ripristinato.' });
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#B89758]/40 bg-white px-4 py-2 text-xs font-medium text-[#5C5555] transition-colors hover:border-[#6E1E2A] hover:text-[#6E1E2A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ripristina Demo
            </button>
          )}

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#6E1E2A]/30 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6E1E2A] transition-colors hover:bg-[#6E1E2A] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Esci
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className={`mt-5 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          <span className="flex items-center gap-2.5">
            {feedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-red-700" />
            )}
            {feedback.message}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Chiudi avviso"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full opacity-75 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Switcher Mobile & iPad Portrait (< lg) per alternare comodamente tra Catalogo e Form */}
      <div
        role="tablist"
        aria-label="Sezioni Dashboard"
        className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-[#B89758]/30 bg-white p-1.5 shadow-sm lg:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'catalog'}
          onClick={() => setMobileTab('catalog')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-all ${
            mobileTab === 'catalog'
              ? 'bg-[#6E1E2A] text-white shadow-sm'
              : 'text-[#5C5555] hover:text-[#1F1D1D]'
          }`}
        >
          <LayoutGrid className="h-4 w-4" />
          Catalogo ({products.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'form'}
          onClick={() => setMobileTab('form')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-all ${
            mobileTab === 'form'
              ? 'bg-[#6E1E2A] text-white shadow-sm'
              : 'text-[#5C5555] hover:text-[#1F1D1D]'
          }`}
        >
          {editingId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {editingId ? 'Modifica Foto' : 'Nuova Foto'}
        </button>
      </div>

      {/* Layout 2 colonne su Desktop (lg+), a schede su Mobile/iPad Portrait */}
      <div className="mt-6 lg:mt-8 grid gap-8 lg:grid-cols-[410px_1fr] lg:items-start">
        {/* FORM CARICAMENTO / MODIFICA */}
        <section
          className={`rounded-2xl border border-[#B89758]/30 bg-white p-5 shadow-[0_6px_24px_rgba(31,29,29,0.04)] sm:p-7 ${
            mobileTab === 'form' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-medium text-[#1F1D1D]">
              {editingId ? 'Modifica Creazione' : 'Nuova Fotografia'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="min-h-[36px] text-xs font-medium text-[#6E1E2A] underline underline-offset-4"
              >
                Annulla
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Drag & Drop / Galleria iOS & iPadOS */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555] mb-2">
                Fotografia Prodotto
              </label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`group relative flex min-h-[150px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                  dragActive
                    ? 'border-[#6E1E2A] bg-[#6E1E2A]/5'
                    : 'border-[#B89758]/45 bg-[#FAF8F5] hover:border-[#6E1E2A]/60'
                }`}
              >
                {previewUrl ? (
                  <div className="w-full space-y-2.5">
                    <img
                      src={previewUrl}
                      alt="Anteprima immagine"
                      className="mx-auto max-h-52 w-full rounded-lg object-cover"
                    />
                    <p className="text-xs font-medium text-[#6E1E2A]">
                      Tocca o trascina per sostituire la foto
                    </p>
                  </div>
                ) : (
                  <div className="py-4">
                    <Upload className="mx-auto h-7 w-7 text-[#6E1E2A]/75 transition-transform group-hover:-translate-y-0.5" />
                    <p className="mt-2.5 text-sm font-medium text-[#1F1D1D]">
                      Scegli dalla galleria o trascina una foto
                    </p>
                    <p className="mt-1 text-xs text-[#5C5555]">JPG, PNG o WebP</p>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFilePicked(e.target.files?.[0])}
                  className="sr-only"
                />
              </div>
            </div>

            {/* Titolo (text-base su mobile per evitare auto-zoom iOS Safari) */}
            <div>
              <label
                htmlFor="prod-title"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555] mb-1.5"
              >
                Titolo *
              </label>
              <input
                id="prod-title"
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Es. Perle Millefiori Rubino anni '40"
                className="min-h-[44px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-3.5 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Categoria */}
            <div>
              <label
                htmlFor="prod-category"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555] mb-1.5"
              >
                Categoria *
              </label>
              <select
                id="prod-category"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as ProductCategory })
                }
                className="min-h-[44px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-3.5 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
              >
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Epoca Vetro */}
            <div>
              <label
                htmlFor="prod-era"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555] mb-1.5"
              >
                Epoca del Vetro
              </label>
              <input
                id="prod-era"
                type="text"
                value={form.glassEra}
                onChange={(e) => setForm({ ...form, glassEra: e.target.value })}
                placeholder="Es. Vetro di Murano anni '30 – '40"
                className="min-h-[44px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-3.5 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Tecnica */}
            <div>
              <label
                htmlFor="prod-technique"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555] mb-1.5"
              >
                Tecnica di Lavorazione
              </label>
              <input
                id="prod-technique"
                type="text"
                value={form.technique}
                onChange={(e) => setForm({ ...form, technique: e.target.value })}
                placeholder="Es. Lavorazione a lume con vette Firenze"
                className="min-h-[44px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-3.5 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Descrizione */}
            <div>
              <label
                htmlFor="prod-description"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555] mb-1.5"
              >
                Breve Descrizione *
              </label>
              <textarea
                id="prod-description"
                rows={4}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Descrivi i dettagli storici, i colori e la lavorazione a lume..."
                className="w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-3.5 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#6E1E2A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#4A121B] disabled:opacity-60"
            >
              {editingId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {submitting
                ? 'Salvataggio in corso…'
                : editingId
                  ? 'Salva Modifiche'
                  : 'Pubblica nella Galleria'}
            </button>
          </form>
        </section>

        {/* GRIGLIA PRODOTTI CARICATI */}
        <section className={mobileTab === 'catalog' ? 'block' : 'hidden lg:block'}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl font-medium text-[#1F1D1D]">
              Creazioni Pubblicate ({products.length})
            </h2>
            <p className="text-xs text-[#5C5555]">
              Usa le frecce per riordinare la galleria
            </p>
          </div>

          {products.length === 0 ? (
            <div className="rounded-2xl border border-[#B89758]/25 bg-white p-10 text-center">
              <ImageIcon className="mx-auto h-8 w-8 text-[#B89758]" />
              <p className="mt-3 text-sm text-[#5C5555]">
                Nessuna foto nel catalogo. Carica la prima creazione.
              </p>
              <button
                type="button"
                onClick={() => setMobileTab('form')}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6E1E2A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white lg:hidden"
              >
                <Plus className="h-4 w-4" />
                Aggiungi Fotografia
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {products.map((product, index) => (
                <article
                  key={product.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all ${
                    editingId === product.id
                      ? 'border-[#6E1E2A] ring-2 ring-[#6E1E2A]/20'
                      : 'border-[#B89758]/25'
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1F1D1D]">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#E6D6B8] backdrop-blur-sm">
                      #{index + 1} · {product.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#1F1D1D]">
                        {product.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C5555]">
                        {product.description}
                      </p>
                      <p className="mt-2 text-[0.72rem] font-medium text-[#6E1E2A]">
                        {product.glassEra}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#B89758]/15 pt-3.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => moveProduct(index, 'up')}
                          disabled={index === 0}
                          aria-label={`Sposta su ${product.title}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B89758]/35 text-[#5C5555] hover:border-[#6E1E2A] hover:text-[#6E1E2A] disabled:opacity-35"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveProduct(index, 'down')}
                          disabled={index === products.length - 1}
                          aria-label={`Sposta giù ${product.title}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B89758]/35 text-[#5C5555] hover:border-[#6E1E2A] hover:text-[#6E1E2A] disabled:opacity-35"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(product)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#B89758]/40 px-3.5 py-2 text-xs font-medium text-[#1F1D1D] transition-colors hover:border-[#6E1E2A] hover:text-[#6E1E2A]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Modifica
                        </button>
                        <button
                          type="button"
                          onClick={() => setProductToDelete(product)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/70 px-3.5 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Elimina
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* DIALOG NATIVO CONFERMA ELIMINAZIONE */}
      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-confirm-title"
        onClose={() => {
          if (deleteDialogRef.current) deleteDialogRef.current.returnValue = '';
          setProductToDelete(null);
        }}
        className="w-full h-full items-center justify-center p-4"
      >
        {productToDelete && (
          <div className="w-full max-w-md rounded-2xl border border-[#B89758]/35 bg-[#FAF8F5] p-6 shadow-2xl">
            <h1
              id="delete-confirm-title"
              className="font-serif text-2xl font-medium text-[#1F1D1D]"
            >
              Eliminare questa creazione?
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C5555]">
              Stai per rimuovere{' '}
              <strong className="text-[#1F1D1D]">{productToDelete.title}</strong> dalla
              galleria e dalla Home. Questa azione non può essere annullata.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                autoFocus
                onClick={() => setProductToDelete(null)}
                className="min-h-[44px] rounded-full border border-[#B89758]/40 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1F1D1D] hover:bg-[#F3EFE8]"
              >
                Annulla
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="min-h-[44px] rounded-full bg-red-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-red-800"
              >
                Elimina definitivamente
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
