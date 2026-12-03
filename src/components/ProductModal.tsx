import { useEffect } from 'react';
import { ProductItem } from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToQuote: (productId: ProductItem['id']) => void;
}

export function ProductModal({ product, onClose, onAddToQuote }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-dark/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto border border-warm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h3 id="product-modal-title" className="font-headline-sm text-headline-sm text-espresso-dark">
            {product.modalTitle}
          </h3>
          <button
            type="button"
            className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
            onClick={onClose}
            aria-label="Fechar janela"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="relative h-48 w-full rounded-xl overflow-hidden bg-surface-container-low">
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full object-cover"
            fallbackTitle={product.shortName}
          />
          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-espresso-dark/80 text-cream-bg font-label-md text-label-md backdrop-blur-sm">
            {product.weightBadge}
          </span>
        </div>

        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          {product.modalBody}
        </p>

        <div className="p-4 bg-surface-container rounded-xl font-body-sm text-body-sm text-on-surface space-y-1.5">
          {product.modalSpecs.map((spec) => (
            <p key={spec.label}>
              <strong className="text-espresso-dark">{spec.label}:</strong> {spec.value}
            </p>
          ))}
        </div>

        <div className="space-y-1.5">
          <p className="font-label-md text-label-md text-secondary uppercase">
            Sugestões de recheio
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {product.pairingIdeas.join(' · ')}
          </p>
        </div>

        <div className="pt-2 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            className="px-4 py-2.5 rounded-lg bg-surface-container text-espresso-dark font-title-md text-label-lg hover:bg-surface-container-high transition-colors cursor-pointer"
            onClick={onClose}
          >
            Fechar
          </button>
          <button
            type="button"
            className="px-4 py-2.5 rounded-lg bg-crust-light text-espresso-dark font-title-md text-label-lg hover:bg-secondary-fixed transition-colors cursor-pointer"
            onClick={() => {
              onAddToQuote(product.id);
              onClose();
            }}
          >
            Adicionar ao orçamento
          </button>
          <a
            className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-title-md text-label-lg hover:bg-primary-container transition-colors inline-flex items-center gap-1.5"
            href={product.whatsappText}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>Pedir no WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
