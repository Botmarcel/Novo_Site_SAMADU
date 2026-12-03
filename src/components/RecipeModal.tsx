import { useEffect } from 'react';
import { RecipeItem, RoutePath } from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface RecipeModalProps {
  recipe: RecipeItem | null;
  onClose: () => void;
  onOrderProduct: (productId: RecipeItem['productId']) => void;
  onNavigate: (route: RoutePath) => void;
}

export function RecipeModal({ recipe, onClose, onOrderProduct }: RecipeModalProps) {
  useEffect(() => {
    if (!recipe) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [recipe, onClose]);

  if (!recipe) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-dark/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest max-w-2xl w-full rounded-2xl p-6 lg:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto border border-warm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label-md text-label-md text-secondary uppercase">
              {recipe.forProduct} · {recipe.prepTime} · {recipe.yieldText}
            </span>
            <h3
              id="recipe-modal-title"
              className="font-headline-md text-headline-md text-espresso-dark mt-1"
            >
              {recipe.title}
            </h3>
          </div>
          <button
            type="button"
            className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer shrink-0"
            onClick={onClose}
            aria-label="Fechar receita"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="relative h-56 w-full rounded-xl overflow-hidden bg-surface-container-low">
          <SafeImage
            src={recipe.image}
            alt={recipe.imageAlt}
            className="w-full h-full object-cover"
            fallbackTitle={recipe.title}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 bg-surface-container-low rounded-xl p-4 space-y-3">
            <h4 className="font-title-md text-title-md text-espresso-dark">Ingredientes</h4>
            <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
              {recipe.ingredients.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-7 space-y-3">
            <h4 className="font-title-md text-title-md text-espresso-dark">Modo de preparo</h4>
            <ol className="space-y-2.5 font-body-sm text-body-sm text-on-surface-variant">
              {recipe.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-crust-light text-espresso-dark font-bold text-label-tag shrink-0 mt-0.5 tabular-nums">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-parchment-surface flex items-start gap-3">
          <span className="material-symbols-outlined text-[20px] text-terracotta shrink-0 mt-0.5">
            tips_and_updates
          </span>
          <p className="font-body-sm text-body-sm text-on-surface">
            <strong className="text-espresso-dark">Segredo Samadu:</strong> {recipe.chefTip}
          </p>
        </div>

        <div className="pt-2 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg bg-surface-container text-espresso-dark font-title-md text-label-lg hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={() => {
              onOrderProduct(recipe.productId);
              onClose();
            }}
            className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-title-md text-label-lg hover:bg-primary-container transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
            <span>Encomendar casquinha para esta receita</span>
          </button>
        </div>
      </div>
    </div>
  );
}
