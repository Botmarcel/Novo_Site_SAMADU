import { useState } from 'react';
import { RECIPES, RecipeItem } from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface RecipesViewProps {
  onSelectRecipe: (recipe: RecipeItem) => void;
}

export function RecipesView({ onSelectRecipe }: RecipesViewProps) {
  const [filter, setFilter] = useState<'todas' | 'doce' | 'salgado'>('todas');

  const filtered =
    filter === 'todas' ? RECIPES : RECIPES.filter((r) => r.category === filter);

  const getRecipeBadgeClasses = (style: RecipeItem['badgeStyle']) => {
    if (style === 'gold') return 'bg-secondary-container text-on-secondary-container';
    if (style === 'green') return 'bg-tertiary-fixed text-on-tertiary-fixed';
    return 'bg-primary-fixed text-on-primary-fixed';
  };

  return (
    <div className="w-full py-12 lg:py-16 bg-surface-container-low min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-warm pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="font-label-tag text-label-tag uppercase tracking-wider text-primary">
              Inspirações Culinárias
            </span>
            <h1 className="font-headline-lg text-headline-lg text-espresso-dark">
              Receitas e inspirações
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Recheios testados para manter a crocância das casquinhas Samadu do primeiro ao último
              convidado. Clique em qualquer receita para abrir o passo a passo completo.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-surface-container rounded-lg self-start lg:self-auto">
            {(
              [
                { id: 'todas', label: 'Todas' },
                { id: 'doce', label: 'Doces' },
                { id: 'salgado', label: 'Salgadas' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-md font-title-md text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-surface-container-lowest text-espresso-dark shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((recipe) => (
            <article
              key={recipe.id}
              onClick={() => onSelectRecipe(recipe)}
              className="group bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-xl transition-all duration-200 space-y-4 flex flex-col cursor-pointer border border-warm/40"
            >
              <div className="relative h-52 rounded-lg overflow-hidden bg-surface-container-low">
                <SafeImage
                  src={recipe.image}
                  alt={recipe.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  fallbackTitle={recipe.title}
                />
                <span
                  className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded font-label-tag text-label-tag font-semibold ${getRecipeBadgeClasses(
                    recipe.badgeStyle
                  )}`}
                >
                  {recipe.badge}
                </span>
              </div>

              <div className="flex-1 space-y-1.5">
                <span className="font-label-md text-label-md text-secondary uppercase">
                  {recipe.forProduct}
                </span>
                <h2 className="font-title-lg text-title-lg text-espresso-dark group-hover:text-primary transition-colors">
                  {recipe.title}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {recipe.description}
                </p>
              </div>

              <div className="pt-3 border-t border-warm/60 flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
                <span className="flex items-center gap-1 tabular-nums">
                  <span className="material-symbols-outlined text-[16px] text-terracotta">
                    timer
                  </span>
                  <span>{recipe.prepTime}</span>
                </span>
                <span className="text-primary font-semibold inline-flex items-center gap-1">
                  <span>Ver receita</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Practical Serving Tips */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 lg:p-8 border border-warm grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <h3 className="font-title-md text-title-md text-espresso-dark">
              01. Recheie próximo ao servir
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Para Canudos e Cannoli com cremes úmidos, recheie até 1 hora antes do evento para
              garantir o estalo crocante característico.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-title-md text-title-md text-espresso-dark">
              02. Barquetes resistentes
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              As Barquetes Assadas Samadu suportam salpicão, maioneses e patês cremosos com
              excelente estabilidade na mesa de canapés.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-title-md text-title-md text-espresso-dark">
              03. Sem forno, sem sujeira
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Todas as casquinhas saem da embalagem prontas para receber o recheio — agilidade real
              para cozinhas de buffet e festas em casa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
