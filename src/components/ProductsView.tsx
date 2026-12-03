import { useState } from 'react';
import { PRODUCTS, ProductItem, RoutePath } from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface ProductsViewProps {
  onSelectProduct: (product: ProductItem) => void;
  onAddToQuote: (productId: ProductItem['id']) => void;
  onNavigate: (route: RoutePath) => void;
}

type FilterType = 'todos' | 'salgado' | 'doce' | 'internacional';

export function ProductsView({ onSelectProduct, onAddToQuote, onNavigate }: ProductsViewProps) {
  const [filter, setFilter] = useState<FilterType>('todos');

  const filteredProducts =
    filter === 'todos' ? PRODUCTS : PRODUCTS.filter((p) => p.categoryType === filter);

  return (
    <div className="w-full py-12 lg:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-warm pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="font-label-tag text-label-tag tracking-wider uppercase text-secondary">
              Catálogo Samadu
            </span>
            <h1 className="font-headline-lg text-headline-lg text-espresso-dark">
              Nossas casquinhas artesanais
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Prontas para rechear em versões doces ou salgadas. Embaladas com proteção antirruptura
              para o lar, buffets, padarias e empórios.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-surface-container rounded-lg self-start lg:self-auto">
            {(
              [
                { id: 'todos', label: 'Todos' },
                { id: 'salgado', label: 'Salgada & Coquetel' },
                { id: 'doce', label: 'Doces & Sobremesas' },
                { id: 'internacional', label: 'Linha Internacional' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-md font-title-md text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className={`flex flex-col bg-surface-container-lowest rounded-2xl p-6 shadow-md transition-all duration-300 relative ${
                product.featured ? 'ring-2 ring-crust-gold' : 'border border-warm'
              }`}
            >
              <div className="relative h-60 w-full rounded-xl overflow-hidden bg-surface-container-low mb-5">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={product.shortName}
                />
                <span
                  className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-tag text-label-tag uppercase tracking-wider shadow ${
                    product.categoryType === 'doce'
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-tertiary text-on-tertiary'
                  }`}
                >
                  {product.categoryTag}
                </span>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-espresso-dark/80 text-cream-bg font-label-md text-label-md backdrop-blur-sm tabular-nums">
                  {product.weightBadge}
                </span>
              </div>

              <div className="space-y-3 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-headline-sm text-headline-sm text-espresso-dark font-semibold">
                    {product.name}
                  </h2>
                  <span className="font-label-md text-label-md text-secondary font-bold whitespace-nowrap">
                    {product.highlightLabel}
                  </span>
                </div>
                <p className="font-title-md text-title-md text-terracotta font-semibold">
                  {product.subtitle}
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {product.description}
                </p>

                <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1 font-body-sm text-body-sm text-on-surface-variant">
                  <p>
                    <strong className="text-espresso-dark">Atacado / B2B:</strong>{' '}
                    {product.wholesaleUnits}
                  </p>
                  <p>
                    <strong className="text-espresso-dark">Validade:</strong> {product.shelfLife}
                  </p>
                </div>

                <div className="pt-3 mt-auto flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-surface-container text-espresso-dark font-title-md text-label-lg hover:bg-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Ficha técnica
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToQuote(product.id)}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-title-md text-label-lg hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Incluir no pedido
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 lg:p-8 border border-warm shadow-sm space-y-5">
          <div>
            <span className="font-label-tag text-label-tag uppercase tracking-wider text-secondary">
              Comparativo Rápido
            </span>
            <h2 className="font-headline-md text-headline-md text-espresso-dark mt-1">
              Especificações da linha artesanal
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-warm font-label-md text-label-md text-secondary uppercase">
                  <th className="py-3 pr-4">Produto</th>
                  <th className="py-3 px-4">Peso / Rendimento</th>
                  <th className="py-3 px-4">Preparo</th>
                  <th className="py-3 px-4">Indicação principal</th>
                  <th className="py-3 pl-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm/60 font-body-sm text-body-sm text-on-surface-variant">
                {PRODUCTS.map((p) => (
                  <tr key={p.id}>
                    <td className="py-4 pr-4 font-semibold text-espresso-dark">{p.shortName}</td>
                    <td className="py-4 px-4 tabular-nums">{p.weightBadge}</td>
                    <td className="py-4 px-4">{p.highlightLabel}</td>
                    <td className="py-4 px-4">{p.pairingIdeas.slice(0, 2).join(', ')}</td>
                    <td className="py-4 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => onNavigate('fale-conosco-e-encomendas')}
                        className="text-primary font-semibold hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Cotar agora
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
