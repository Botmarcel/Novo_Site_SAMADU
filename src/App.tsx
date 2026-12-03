import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HistoryView } from './components/HistoryView';
import { HomeView } from './components/HomeView';
import { LegalModal } from './components/LegalModal';
import { LocationView } from './components/LocationView';
import { OrderQuoteView, QuoteQuantities } from './components/OrderQuoteView';
import { ProductModal } from './components/ProductModal';
import { ProductsView } from './components/ProductsView';
import { RecipeModal } from './components/RecipeModal';
import { RecipesView } from './components/RecipesView';
import { ProductItem, RecipeItem, RoutePath } from './data/samaduData';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RoutePath>('inicio');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeItem | null>(null);
  const [legalModal, setLegalModal] = useState<'privacidade' | 'termos' | null>(null);
  const [b2bDefault, setB2bDefault] = useState(false);
  const [quoteQuantities, setQuoteQuantities] = useState<QuoteQuantities>({
    barquetes: 0,
    canudos: 0,
    cannoli: 0,
  });

  const totalQuoteItems = Object.values(quoteQuantities).reduce((sum, q) => sum + q, 0);

  const handleNavigate = (route: RoutePath, options?: { b2b?: boolean }) => {
    setB2bDefault(Boolean(options?.b2b));
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (productId: ProductItem['id'], delta: number) => {
    setQuoteQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(0, prev[productId] + delta),
    }));
  };

  const handleAddToQuoteAndNavigate = (productId: ProductItem['id']) => {
    setQuoteQuantities((prev) => ({
      ...prev,
      [productId]: prev[productId] + 1,
    }));
    handleNavigate('fale-conosco-e-encomendas');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Header
        activeRoute={activeRoute}
        onNavigate={(route) => handleNavigate(route)}
        quoteCount={totalQuoteItems}
      />

      <main className="w-full pt-20 bg-background flex-1">
        {activeRoute === 'inicio' && (
          <HomeView
            onSelectProduct={(p) => setSelectedProduct(p)}
            onSelectRecipe={(r) => setSelectedRecipe(r)}
            onNavigate={handleNavigate}
          />
        )}

        {activeRoute === 'produtos' && (
          <ProductsView
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToQuote={handleAddToQuoteAndNavigate}
            onNavigate={(route) => handleNavigate(route)}
          />
        )}

        {activeRoute === 'receitas-e-inspiracoes' && (
          <RecipesView onSelectRecipe={(r) => setSelectedRecipe(r)} />
        )}

        {activeRoute === 'nossa-historia' && (
          <HistoryView onNavigate={(route) => handleNavigate(route)} />
        )}

        {activeRoute === 'onde-encontrar' && (
          <LocationView onNavigate={(route) => handleNavigate(route)} />
        )}

        {activeRoute === 'fale-conosco-e-encomendas' && (
          <OrderQuoteView
            quantities={quoteQuantities}
            onUpdateQuantity={handleUpdateQuantity}
            onResetQuantities={() =>
              setQuoteQuantities({ barquetes: 0, canudos: 0, cannoli: 0 })
            }
            initialB2B={b2bDefault}
          />
        )}
      </main>

      <Footer
        onNavigate={(route) => handleNavigate(route)}
        onOpenLegal={(type) => setLegalModal(type)}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToQuote={handleAddToQuoteAndNavigate}
      />

      <RecipeModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        onOrderProduct={handleAddToQuoteAndNavigate}
        onNavigate={(route) => handleNavigate(route)}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
